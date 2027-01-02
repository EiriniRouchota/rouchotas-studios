import type { MetadataRoute } from "next";
import { ACTIVE_ROOMS, getRoomSlug } from "./accommodation/room-data";
import { siteUrl } from "./site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/accommodation", "/experiences", "/reviews"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const roomRoutes = ACTIVE_ROOMS.map((room) => ({
    url: `${siteUrl}/accommodation/${getRoomSlug(room)}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...roomRoutes];
}
