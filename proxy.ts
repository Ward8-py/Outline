import { clerkMiddleware } from "@clerk/nextjs/server";

import { signInUrl, signUpUrl } from "@/lib/auth-routes";

export default clerkMiddleware(
  async (auth, request) => {
    const { pathname } = request.nextUrl;
    const isPublicAuthPath = [signInUrl, signUpUrl].some((url) => {
      const path = new URL(url, request.url).pathname.replace(/\/+$/, "") || "/";
      return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
    });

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
