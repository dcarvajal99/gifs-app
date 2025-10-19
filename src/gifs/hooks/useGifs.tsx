import { useRef, useState } from "react";
import { getGifs } from "../actions/get-gifs.action";
import type { Gif } from "../interfaces/gif.interface";


export const useGifs = () => {
  const [previousSearches, setPreviousSearches] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);
  const gifCache = useRef<Record<string, Gif[]>>({});


  const handleTermClicked = async (term: string) => {
    if (gifCache.current[term]) {
      setGifs(gifCache.current[term]);
      return;
    }



    setGifs(await getGifs(term));
  };

  const handleSearch = async (search: string) => {
    search = search.toLocaleLowerCase();

    if (search.trim().length === 0) return;

    if (!previousSearches.includes(search)) {
      setPreviousSearches([search, ...previousSearches]);
    }

    setPreviousSearches([search, ...previousSearches.slice(0, 7)]);

    const gifsFetched: Gif[] = await getGifs(search);

    setGifs(gifsFetched);

    gifCache.current[search] = gifsFetched;
  };
  return {
    gifs,
    previousSearches,
    handleSearch,
    handleTermClicked,
  };
};
