import type { SignIn } from "@clerk/nextjs";
import type { ComponentProps } from "react";

export const authAppearance = {
  elements: {
    rootBox: { width: "100%" },
    cardBox: {
      width: "100%",
      maxWidth: "100%",
      borderColor: "var(--border-default)",
      borderRadius: "1rem",
      boxShadow: "none",
    },
    card: { boxShadow: "none" },
    headerTitle: { fontSize: "1.375rem", fontWeight: 600, letterSpacing: "-0.025em" },
    headerSubtitle: { color: "var(--text-secondary)" },
    socialButtonsBlockButton: { borderColor: "var(--border-subtle)" },
    formFieldInput: { borderColor: "var(--border-subtle)" },
    formButtonPrimary: { backgroundImage: "none" },
  },
} satisfies NonNullable<ComponentProps<typeof SignIn>["appearance"]>;
