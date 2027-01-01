import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const { loadEnvConfig } = require("@next/env");
loadEnvConfig(process.cwd());

const { handler } = require("../.next/server/middleware.js");
const origin = "http://localhost:3000";

test("the proxy leaves project API auth to the route handlers", () => {
  const { functions } = require("../.next/server/functions-config-manifest.json");
  const patterns = functions["/_middleware"].matchers.map(({ regexp }) => new RegExp(regexp));
  const matches = (path) => patterns.some((pattern) => pattern.test(path));

  assert.equal(matches("/api/projects"), false);
  assert.equal(matches("/api/projects/project-id"), false);
  assert.equal(matches("/api/projects/project-id/other"), true);
  assert.equal(matches("/api/projects-archive"), true);
  assert.equal(matches("/editor"), true);
});

function runProxy(pathname) {
  // Exercise the built proxy without rendering pages or starting a Clerk browser handshake.
  const request = new Request(new URL(pathname, origin), {
    headers: { Accept: "text/html", "Sec-Fetch-Dest": "empty", Host: "localhost:3000" },
  });
  return handler(request, {});
}

for (const pathname of ["/sign-in", "/sign-in/factor-one", "/sign-up", "/sign-up/verify-email-address"]) {
  test(`signed-out requests can reach ${pathname}`, async () => {
    const response = await runProxy(pathname);
    assert.equal(response.status, 200);
    const rewrite = response.headers.get("x-middleware-rewrite");
    if (rewrite) {
      assert.equal(new URL(rewrite, origin).pathname, pathname);
    } else {
      assert.equal(response.headers.get("x-middleware-next"), "1");
    }
  });
}

for (const pathname of ["/", "/editor", "/sign-in-settings", "/workspace/sign-in", "/workspace/sign-up"]) {
  test(`signed-out requests to ${pathname} are sent to sign-in`, async () => {
    const response = await runProxy(pathname);
    assert.equal(response.status, 307);
    const location = response.headers.get("location");
    assert.ok(location);
    assert.equal(new URL(location, origin).pathname.replace(/\/$/, ""), "/sign-in");
  });
}
