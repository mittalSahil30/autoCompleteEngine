import { useState, useEffect, useRef } from 'react';
import { fetchSuggestions, saveSelectedQuery } from '../api/search';

export const useSearch = (userId) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [didYouMean, setDidYouMean] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (query.length > 1) {
      debounceRef.current = setTimeout(async () => {
        setIsLoading(true);
        try {
          const data = await fetchSuggestions({ query, userId });
          setSuggestions(data.suggestions);
          setDidYouMean(data.didYouMean);
          setIsOpen(true);
        } catch (err) {
          console.error('Search error:', err);
          setSuggestions([]);
          setDidYouMean(null);
        } finally {
          setIsLoading(false);
        }
      }, 300);
    } else {
      setSuggestions([]);
      setDidYouMean(null);
      setIsOpen(false);
    }

    return () => clearTimeout(debounceRef.current);
  }, [query, userId]);

  const selectSuggestion = async (text) => {
    setQuery(text);
    setSuggestions([]);
    setDidYouMean(null);
    setIsOpen(false);

    try {
      await saveSelectedQuery({ query: text, userId });

    } catch (err) {
      console.error('Failed to save the selected Query:', err);
    }
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setDidYouMean(null);
    setIsOpen(false);
  };

  const closeDropdown = () => setIsOpen(false);

  return {
    query,
    setQuery,
    suggestions,
    didYouMean,
    isLoading,
    isOpen,
    selectSuggestion,
    clearSearch,
    closeDropdown,
  };
};
