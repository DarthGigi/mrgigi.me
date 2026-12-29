import { query } from "$app/server";
import { RAINDROP_ACCESS_TOKEN } from "$app/env/private";
import type {
  RaindropBookmarkItem,
  RaindropCollection,
  RaindropCollectionWithSlug
} from "#lib/types/raindrop";
import { error } from "@sveltejs/kit";
import { z } from "zod";

const RAINDROP_API_URL = "https://api.raindrop.io/rest/v1";

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

const options = {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${RAINDROP_ACCESS_TOKEN}`
  }
} satisfies RequestInit;

// Goes into the API path, so anything but a number could reach other Raindrop endpoints with our token.
const collectionId = z.int().positive();

export const getBookmarkItems = query(
  z.object({
    id: collectionId,
    pageIndex: z.int().nonnegative().default(0)
  }),
  async ({ id, pageIndex }) => {
    try {
      const response = await fetch(
        `${RAINDROP_API_URL}/raindrops/${id}?` +
          new URLSearchParams({
            page: pageIndex.toString(),
            perpage: "50"
          }),
        { ...options, signal: AbortSignal.timeout(10000) }
      );

      if (!response.ok) {
        error(500, `HTTP error! status: ${response.status}`);
      }

      const data: { items: RaindropBookmarkItem[] } = await response.json();

      return data;
    } catch (error) {
      console.error(`Failed to fetch bookmark items: ${getErrorMessage(error)}`);
      return null;
    }
  }
);

export const getCollections = query(async () => {
  try {
    const response = await fetch(`${RAINDROP_API_URL}/collections`, {
      ...options,
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      error(500, `HTTP error! status: ${response.status}`);
    }

    const collections: { result: boolean; items: RaindropCollectionWithSlug[] } =
      await response.json();
    return collections.items;
  } catch (error) {
    console.error(`Failed to fetch collections: ${getErrorMessage(error)}`);
    return null;
  }
});

export const getCollection = query(
  z.object({
    id: collectionId
  }),
  async ({ id }) => {
    try {
      const response = await fetch(`${RAINDROP_API_URL}/collection/${id}`, {
        ...options,
        signal: AbortSignal.timeout(10000)
      });
      const data: RaindropCollection = await response.json();
      return data;
    } catch (error) {
      console.info(error);
      return null;
    }
  }
);
