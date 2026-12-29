import { dev } from "$app/env";
import OgImage from "#lib/components/og-image.svelte";
import appStyles from "$src/routes/layout.css?inline";
import { render } from "svelte/server";
import { ImageResponse } from "takumi-js/response";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async ({ request }) => {
  try {
    const { body } = await render(OgImage);

    const isSameOrigin = request.headers.get("sec-fetch-site") === "same-origin";
    console.log(`Generating OG image. Same origin: ${isSameOrigin}, Dev mode: ${dev}`);

    const imageResponse = new ImageResponse(body, {
      width: 1200,
      height: 630,
      headers: {
        "cache-control":
          dev || isSameOrigin
            ? "no-cache, no-store, must-revalidate"
            : "public, max-age=2629746, immutable"
      },
      css: appStyles
    });

    // Rendering errors only surface here; without this they would reach the client as a broken image.
    await imageResponse.ready;

    return imageResponse;
  } catch (error) {
    console.error("Error generating image:", error);
    return new Response(
      `Failed to generate image: ${error instanceof Error ? error.message : "Unknown error"}`,
      {
        status: 500
      }
    );
  }
};
