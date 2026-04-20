import { useState, useCallback } from 'react';
import { api } from '../services/api';
import { debounce } from '../utils/helpers';

export function useSuggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(
    debounce(async (query) => {
      if (!query || query.length < 2) { setSuggestions([]); return; }
      setLoading(true);
      try {
        const data = await api.getSuggestions(query);
        setSuggestions(data.suggestions || []);
      } catch {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 280),
    []
  );

  return { suggestions, loading, fetchSuggestions: fetch, clearSuggestions: () => setSuggestions([]) };
}