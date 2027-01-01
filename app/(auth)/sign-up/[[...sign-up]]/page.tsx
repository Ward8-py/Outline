import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

import { authAppearance } from "../../appearance";

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUp appearance={authAppearance} />
    </Suspense>
  );
}
