import { existsSync } from "node:fs";
import { join } from "node:path";
import { hackathon, type HackathonLanguage } from "../data/hackathon";
import { backpropEvent } from "../data/agenda";

const assetDirectory = `/images/events/${hackathon.slug}`;

export function getHackathonAsset(filename: string) {
  const path = filename.startsWith("/") ? filename : `${assetDirectory}/${filename}`;
  if (existsSync(join("public", path.slice(1)))) return path;
  if (filename.startsWith("/") || filename.startsWith("cover.")) return undefined;

  const legacyPath = `/images/events/${backpropEvent.id}/${filename}`;
  return existsSync(join("public", legacyPath.slice(1))) ? legacyPath : undefined;
}

export function getHackathonCover(lang: HackathonLanguage) {
  return getHackathonAsset(`cover.${lang}.webp`)
    ?? getHackathonAsset("cover.webp")
    ?? backpropEvent.coverImage;
}
