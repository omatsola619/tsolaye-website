import type { MetadataRoute } from "next";

const BASE = "https://eyeoyibotsolaye.com";
const paths = ["/", "/about", "/design-engineering", "/hollis", "/stikko", "/pill-pal", "/swiftcart"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: path === "/" ? BASE : `${BASE}${path}`,
  }));
}
