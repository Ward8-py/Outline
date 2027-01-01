function normalizeAuthUrl(url: string): string {
  return url.startsWith("/") || URL.canParse(url) ? url : `/${url}`;
}

export const signInUrl = normalizeAuthUrl(process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || "/sign-in");
export const signUpUrl = normalizeAuthUrl(process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL || "/sign-up");
