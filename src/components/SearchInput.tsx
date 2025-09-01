'use client';

import { useEffect, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { usePokemonFilter } from '../Context/PokemonFilterProvider';

export default function SearchInput() {
  const { nameFilter, setNameFilter } = usePokemonFilter();
  const [searchTerm, setSearchTerm] = useState(nameFilter);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    setNameFilter(debouncedSearchTerm);
  }, [debouncedSearchTerm, setNameFilter]);

  useEffect(() => {
    setSearchTerm(nameFilter);
  }, [nameFilter]);

  return (
    <input
      type="text"
      placeholder="Search Pokémon..."
      className="w-full p-3 border border-gray-200 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-dark-900 dark:text-white placeholder-gray-400 dark:placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 transition-all duration-200"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}
