import React, { useState, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setSearchTerm, clearSearch } from "../store/reducers";

export const SearchBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const storeSearchTerm = useAppSelector((state) => state.filter.searchTerm);
  const [inputValue, setInputValue] = useState(storeSearchTerm);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(storeSearchTerm);
  }, [storeSearchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue !== storeSearchTerm) {
        dispatch(setSearchTerm(inputValue));
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [inputValue, storeSearchTerm, dispatch]);

  const handleClear = () => {
    setInputValue("");
    dispatch(clearSearch());
    inputRef.current?.focus();
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Поиск услуг..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        {inputValue && (
          <button
            className="clear-btn"
            onClick={handleClear}
            title="Очистить поиск"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
