import fs from "node:fs";
import path from "node:path";
import { StoryDeck } from "@/components/StoryDeck";
import { DEMO_WRAPPED } from "@/lib/demo-data";
import { isValidWrappedData } from "@/lib/format";
import type { WrappedData } from "@/lib/types";

function readLocalWrapped(): WrappedData | null {
  try {
    const filePath = path.join(process.cwd(), "public", "wrapped.json");
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return isValidWrappedData(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export default function HomePage() {
  const localArchive = readLocalWrapped();
  const initialData = localArchive ?? DEMO_WRAPPED;

  return <StoryDeck initialData={initialData} localArchive={localArchive} />;
}
