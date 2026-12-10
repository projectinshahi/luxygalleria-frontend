import type { Metadata } from "next";
import PolicyPage from "../../components/common/PolicyPage";
import { TERMS } from "../../lib/policies";

export const metadata: Metadata = {
  title: "Terms & Conditions | Luxy Galleria",
  description: "Terms & Conditions for using luxygalleria.com and ordering from Luxy Galleria.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function Page() {
  return <PolicyPage text={TERMS} />;
}
