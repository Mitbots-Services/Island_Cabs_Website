import EnquiryPageClient from "@/components/enquiry/EnquiryPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enquiry Form",
  description:
    "Send a quick enquiry to Island Cabs for taxi services in Rameshwaram, temple tours, airport transfers and outstation travel.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EnquiryFormPage() {
  return <EnquiryPageClient />;
}
