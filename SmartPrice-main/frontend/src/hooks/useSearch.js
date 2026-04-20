import { useState } from 'react';
import { api } from '../services/api';

export function useSearch() {
  const [results, setResults]   = useState([]);
  const [stats, setStats]       = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);
  const [query, setQuery]       = useState('');
  const [sort, setSort]         = useState('price');

  const search = async (searchQuery) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setResults([]);
    setStats(null);
    setAnalysis(null);
    setQuery(searchQuery);

    try {
      const [priceData, analysisData] = await Promise.all([
        api.getPrices(searchQuery),
        api.getAnalysis(searchQuery),
      ]);
      const sorted = [...(priceData.results || [])].sort((a, b) => a.price - b.price);
      setResults(sorted);
      setStats(priceData.stats);
      setAnalysis(analysisData?.analysis || null);
    } catch (err) {
      setError(err.message || 'Failed to fetch prices. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const changeSort = (newSort) => {
    setSort(newSort);
    setResults(prev => {
      const sorted = [...prev];
      if (newSort === 'price')    sorted.sort((a, b) => a.price - b.price);
      if (newSort === 'discount') sorted.sort((a, b) => b.discount - a.discount);
      if (newSort === 'rating')   sorted.sort((a, b) => b.rating - a.rating);
      return sorted;
    });
  };

  return { results, stats, analysis, loading, error, query, sort, search, changeSort };
}