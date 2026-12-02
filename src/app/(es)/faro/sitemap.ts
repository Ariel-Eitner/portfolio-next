import type { MetadataRoute } from "next";
import { faroSitemapEntry, faroJourneySitemapEntry, faroIaSitemapEntry } from "@/lib/faro-sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  return [faroSitemapEntry(), faroJourneySitemapEntry(), faroIaSitemapEntry()];
}
