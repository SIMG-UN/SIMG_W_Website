import { existsSync } from "node:fs";
import { join } from "node:path";
import { hackathon, type HackathonLanguage } from "../data/hackathon";

const assetDirectory = `/images/events/${hackathon.slug}`;

export function getHackathonAsset(filename: string) {
  const path = filename.startsWith("/") ? filename : `${assetDirectory}/${filename}`;
  return existsSync(join("public", path.slice(1))) ? path : undefined;
}

export function getHackathonCover(lang: HackathonLanguage) {
  return getHackathonAsset(`cover.${lang}.webp`) ?? getHackathonAsset("cover.webp");
}
