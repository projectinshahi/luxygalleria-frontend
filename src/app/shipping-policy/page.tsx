import type { Metadata } from "next";
import PolicyPage from "../../components/common/PolicyPage";
import { SHIPPING_POLICY } from "../../lib/policies";

export const metadata: Metadata = {
  title: "Shipping, Local Delivery & Store Pickup Policy | Luxy Galleria",
  description: "Luxy Galleria shipping, local Thalassery delivery and store pickup policy: coverage, dispatch times, delivery timelines, charges and ice gel packs.",
  alternates: { canonical: "/shipping-policy" },
};

export default function Page() {
  return <PolicyPage text={SHIPPING_POLICY} />;
}
