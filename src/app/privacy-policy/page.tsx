import type { Metadata } from "next";
import PolicyPage from "../../components/common/PolicyPage";
import { PRIVACY_POLICY } from "../../lib/policies";

export const metadata: Metadata = {
  title: "Privacy Policy | Luxy Galleria",
  description: "How Luxy Galleria collects, uses, shares and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <PolicyPage text={PRIVACY_POLICY} />;
}
