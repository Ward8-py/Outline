import { clerkMiddleware } from "@clerk/nextjs/server";

import { signInUrl, signUpUrl } from "@/lib/auth-routes";

const publicAuthPaths = [signInUrl, signUpUrl].map((path) =>
  path.replace(/\/+$/, ""),
);

export default clerkMiddleware(
  async (auth, request) => {
    const { pathname } = request.nextUrl;
    const isPublicAuthPath = publicAuthPaths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`),
    );

    if (!isPublicAuthPath) {
      await auth.protect(
        pathname === "/"
          ? { unauthenticatedUrl: new URL(signInUrl, request.url).href }
          : undefined,
      );
    }
  },
  { signInUrl, signUpUrl },
);

export const config = {
  matcher: "/((?!_next(?:/|$)|favicon\\.ico$).*)",
};
