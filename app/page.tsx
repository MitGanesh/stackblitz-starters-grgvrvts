import { getPokemonList, getPokemonTypes } from './api/pokemon/route';
import SearchInput from '@/src/components/SearchInput';
import PokemonGrid from '@/src/components/PokemonGrid';
import PokemonTypeSelect from '@/src/components/PokemonTypeSelect';

export default async function Home() {
  const pokemonList = await getPokemonList();
  const types = await getPokemonTypes();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-dark-900 dark:text-white mb-2">
          Pokémon Explorer
        </h1>
        <p className="text-dark-600 dark:text-dark-300">
          Discover and explore the world of Pokémon
        </p>
      </div>

      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
              Filter by type
            </label>
            <PokemonTypeSelect types={types} />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
              Search by name
            </label>
            <SearchInput />
          </div>
        </div>
      </div>

      <PokemonGrid initialPokemon={pokemonList} />
    </div>
  );
}
