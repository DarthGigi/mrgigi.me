// https://developer.raindrop.io/v1/raindrops
export type RaindropBookmarkItem = {
  _id: number;
  collection: { $id: number };
  cover: string;
  created: string;
  domain: string;
  excerpt: string;
  link: string;
  title: string;
};

// https://developer.raindrop.io/v1/collections
export type RaindropCollection = {
  _id: number;
  count: number;
  // Not in the public API docs, so it may be missing.
  slug?: string;
  title: string;
};
