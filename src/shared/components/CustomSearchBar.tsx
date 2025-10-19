import { useEffect, useState } from "react";

interface CustomSearchBarProps {
  placeholder?: string;
  buttonText?: string;
  onSearch?: (search: string) => void;
}



export const CustomSearchBar = ({ placeholder, buttonText, onSearch }: CustomSearchBarProps) => {
  const [query, setQuery] = useState("");


  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query.length >= 3) {
        onSearch?.(query);
      }
    }, 700);
    
    return () => clearTimeout(timeoutId);
  }, [query, onSearch]);

  const handleSearch = () => {
    onSearch?.(query);
    setQuery("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };
  return (
      <div className="search-container">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || "Search for GIFs..."}
          className="search-input"/>
        <button className="search-button" onClick={handleSearch}>
          {buttonText || "Search"}
        </button>
      </div>
  )
}
