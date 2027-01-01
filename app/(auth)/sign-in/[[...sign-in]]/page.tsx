import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

import { authAppearance } from "../../appearance";

export default function SignInPage() {
  return (
    <Suspense>
      <SignIn appearance={authAppearance} />
    </Suspense>
  );
}
