import { clerkMiddleware } from "@clerk/nextjs/server";

import { signInUrl, signUpUrl } from "@/lib/auth-routes";

export default clerkMiddleware(
  async (auth, request) => {
    const { origin, pathname } = request.nextUrl;
    const isPublicAuthPath = [signInUrl, signUpUrl].some((url) => {
      const path = new URL(url, origin).pathname.replace(/\/+$/, "") || "/";
      return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
    });

    if (!isPublicAuthPath) {
      await auth.protect(
        pathname === "/"
          ? { unauthenticatedUrl: new URL(signInUrl, origin).href }
          : undefined,
      );
    }
  },
  { signInUrl, signUpUrl },
);

export const config = {
  // The project handlers verify Clerk sessions directly and return JSON 401s.
  matcher: "/((?!_next(?:/|$)|favicon\\.ico$|api/projects(?:/[^/]+)?/?$).*)",
};
