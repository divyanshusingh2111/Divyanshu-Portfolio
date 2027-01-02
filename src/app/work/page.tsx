import type { Metadata } from "next";
import { WorkIndexView } from "@/components/portfolio/case-study/work-index";

export const metadata: Metadata = {
  title: "Selected Work — Case Studies | Divyanshu Singh",
  description:
    "Six case studies by Divyanshu Singh: KlimaShift, Autoremov, Trivira, ECG Predictability, Google Pay Lite and Gadia Lohar.",
  keywords: [
    "Divyanshu Singh",
    "Case Studies",
    "UX Design",
    "Product Design",
    "KlimaShift",
    "Autoremov",
    "Trivira",
  ],
  openGraph: {
    title: "Selected Work — Case Studies | Divyanshu Singh",
    description:
      "Six case studies across AI dashboards, brand and e-commerce, and field research.",
    type: "website",
  },
};

export default function WorkIndexPage() {
  return <WorkIndexView />;
}
