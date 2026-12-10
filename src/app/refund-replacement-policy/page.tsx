import type { Metadata } from "next";
import PolicyPage from "../../components/common/PolicyPage";
import { REFUND_POLICY } from "../../lib/policies";

export const metadata: Metadata = {
  title: "Refund & Replacement Policy | Luxy Galleria",
  description: "Luxy Galleria refund and replacement policy: damaged, missing or incorrect items, shelf-life and expiry, chocolate melting, cancellations and refunds.",
  alternates: { canonical: "/refund-replacement-policy" },
};

export default function Page() {
  return <PolicyPage text={REFUND_POLICY} />;
}
