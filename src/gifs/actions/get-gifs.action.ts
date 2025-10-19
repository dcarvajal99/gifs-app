import type { GiphyResponse, Datum } from "../interfaces/giphy.response";
import type { Gif } from "../interfaces/gif.interface";
import giphyApi from "../api/giphy.api";

export const getGifs = async (query: string): Promise<Gif[]> => {
  try {
    const response = await giphyApi<GiphyResponse>(
      `https://api.giphy.com/v1/gifs/search`,
      {
        params: {
            q: query,
          limit: 10,
          offset: 0,
        },
      }
    );
    return response.data.data.map((gif: Datum) => ({
      id: gif.id,
      title: gif.title,
      url: gif.images.fixed_height.url,
      width: Number(gif.images.fixed_height.width),
      height: Number(gif.images.fixed_height.height),
    }));
  } catch (error) {
    console.error("Error fetching GIFs:", error);
    return [];
  }
};
