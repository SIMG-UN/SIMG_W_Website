// Production website used in public links and social previews.
export const siteOrigin = "https://wsimg-un.vercel.app";
export const campaign = "backprop-2026";
const campaignSources = ["instagram", "luma", "email", "whatsapp", "linkedin", "simg"] as const;
export type CampaignSource = typeof campaignSources[number];

export function withCampaign(url: string, source: CampaignSource) {
  const tagged = new URL(url);
  tagged.searchParams.set("utm_source", source);
  tagged.searchParams.set("utm_campaign", campaign);
  return tagged.href;
}

export function getCampaignSource(location: string): CampaignSource {
  const source = new URL(location).searchParams.get("utm_source")?.toLowerCase();
  return campaignSources.find((allowed) => allowed === source) ?? "simg";
}

