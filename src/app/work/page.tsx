import type { Metadata } from "next";
import { WorkArchiveClient } from "@/components/work/WorkArchiveClient";

export const metadata: Metadata = {
  title: "Work Archive",
  description:
    "Explore selected brand transformations, out-of-home takeovers, and culture-led campaigns crafted by SALT Worldwide.",
};

export default function WorkPage() {
  return <WorkArchiveClient />;
}
