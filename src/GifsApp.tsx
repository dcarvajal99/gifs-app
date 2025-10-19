import { GifList } from "./gifs/components/GifList";
import { PreviousSearch } from "./gifs/components/PreviousSearch";
import { useGifs } from "./gifs/hooks/useGifs";
import { CustomHeader } from "./shared/components/CustomHeader";
import { CustomSearchBar } from "./shared/components/CustomSearchBar";


export const GifsApp = () => {

    const { gifs, previousSearches, handleSearch,  handleTermClicked } = useGifs();

  return (
    <>
      <CustomHeader
        title="Buscardor de Gif"
        subtitle="Encuentra los mejores gifs de internet"
      />

      <CustomSearchBar
        placeholder="Buscar gifs..."
        buttonText="Buscar"
        onSearch={handleSearch}
      />

      <PreviousSearch
        searches={previousSearches}
        onSearchClick={handleTermClicked}
      />
      <GifList gifs={gifs} />
    </>
  );
};

