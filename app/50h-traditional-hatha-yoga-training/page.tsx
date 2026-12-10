import type { Metadata } from "next";
import ProgramPage from "@/components/ProgramPage";
import { programme } from "@/lib/content/programmes";

const p = programme("50h-traditional-hatha-yoga-training");

export const metadata: Metadata = { title: p.name, description: p.summary };

export default function Page() {
  return <ProgramPage p={p} />;
}
