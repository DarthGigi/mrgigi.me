import { query } from "$app/server";
import { RAINDROP_ACCESS_TOKEN } from "$app/env/private";
import type { RaindropBookmarkItem, RaindropCollection } from "#lib/types/raindrop";
import { error } from "@sveltejs/kit";

async function fetchItems<T>(path: string): Promise<T[]> {
  const url = `https://api.raindrop.io/rest/v1/${path}`;

  // All visitors share one limit of 120 Raindrop requests a minute.
  const cache = await caches.open("raindrop");
  const cached = await cache.match(url);
  if (cached) return cached.json();

  if (!RAINDROP_ACCESS_TOKEN) throw new Error("RAINDROP_ACCESS_TOKEN is not set");

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${RAINDROP_ACCESS_TOKEN}` },
    signal: AbortSignal.timeout(10_000)
  });
  if (!response.ok) throw new Error(`Raindrop answered ${response.status} for ${path}`);

  const { items } = await response.json();
  if (!Array.isArray(items)) throw new Error(`Raindrop sent no items for ${path}`);

  await cache.put(url, Response.json(items, { headers: { "Cache-Control": "max-age=300" } }));

  return items;
}

export const getCollections = query(async () => {
  const collections = await fetchItems<RaindropCollection>("collections");

  return collections.map(({ _id, count, slug, title }) => ({
    _id,
    count,
    slug: slug || String(_id),
    title
  }));
});

// Unchecked, because an id that is not in the collection list never reaches Raindrop.
export const getBookmarkItems = query("unchecked", async (id: number) => {
  const collection =
    (await getCollections()).find(({ _id }) => _id === id) ?? error(404, "Collection not found");

  // Raindrop sends at most 50 bookmarks per page.
  const pages = await Promise.all(
    Array.from({ length: Math.ceil(collection.count / 50) }, (_, page) =>
      fetchItems<RaindropBookmarkItem>(`raindrops/${id}?perpage=50&page=${page}`)
    )
  );

  // Raw items also hold private notes, highlights and reminders.
  return pages
    .flat()
    .map(({ _id, collection: { $id }, cover, created, domain, excerpt, link, title }) => ({
      _id,
      collection: { $id },
      cover,
      created,
      domain,
      excerpt,
      link,
      title
    }));
});
