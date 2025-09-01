'use client';

import { useEffect, useState } from 'react';
import PokemonCard from './PokemonCard';
import { getPokemonDetails } from '@/app/api/pokemon/route';
import { usePokemonFilter } from '../Context/PokemonFilterProvider';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface PokemonGridProps {
  initialPokemon: { name: string; url: string }[];
}

export default function PokemonGrid({ initialPokemon }: PokemonGridProps) {
  const router = useRouter();
  const pathName = usePathname();
  const searchParms = useSearchParams();
  const [pokemonList, setPokemonList] = useState(initialPokemon);
  const [filteredPokemon, setFilteredPokemon] = useState(initialPokemon);
  const { nameFilter, typeFilter } = usePokemonFilter();

  const params = new URLSearchParams(searchParms.toString());

  useEffect(() => {
    const filterPokemon = async () => {
      let result = [...pokemonList];

      // Filter by name
      if (nameFilter) {
        result = result.filter((p) =>
          p.name.toLowerCase().includes(nameFilter.toLowerCase())
        );
      }

      // Filter by type
      if (typeFilter) {
        const filtered = await Promise.all(
          result.map(async (pokemon) => {
            const details = await getPokemonDetails(pokemon.name);
            return details.types.some((t: any) => t.type.name === typeFilter)
              ? pokemon
              : null;
          })
        );
        result = filtered.filter(Boolean) as { name: string; url: string }[];
      }
      params.set('type', typeFilter);
      params.set('name', nameFilter);
      console.log(pathName);
      router.push(`${pathName}?${params.toString()}`);
      setFilteredPokemon(result);
    };

    filterPokemon();
  }, [nameFilter, typeFilter, pokemonList]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredPokemon.map((pokemon) => (
        <PokemonCard key={pokemon.name} pokemon={pokemon} />
      ))}
    </div>
  );
}
