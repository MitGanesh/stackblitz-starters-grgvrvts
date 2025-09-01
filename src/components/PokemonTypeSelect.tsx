'use client';

import { usePokemonFilter } from '../Context/PokemonFilterProvider';

export default function PokemonTypeSelect({
  types,
}: {
  types: { name: string; url: string }[];
}) {
  const { typeFilter, setTypeFilter } = usePokemonFilter();

  return (
    <select
      value={typeFilter}
      onChange={(e) => setTypeFilter(e.target.value)}
      className="w-full p-3 border border-gray-200 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-dark-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 transition-all duration-200"
    >
      <option value="">All Types</option>
      {types.map((type) => (
        <option key={type.name} value={type.name} className="capitalize">
          {type.name}
        </option>
      ))}
    </select>
  );
}
