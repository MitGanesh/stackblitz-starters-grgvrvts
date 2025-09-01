import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getPokemonDetails } from '../api/pokemon/route';
import Breadcrumb from '@/src/components/Breadcrumb';
import TypeBadge from '@/src/components/TypeBadge';
import StatBar from '@/src/components/StatBar';

export default async function PokemonDetails({
  params,
}: {
  params: { pokemon: string };
}) {
  try {
    const pokemon = await getPokemonDetails(params.pokemon);

    if (!pokemon) {
      return notFound();
    }

    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

    return (
      <div className="space-y-6">
        <Breadcrumb name={params.pokemon} />

        <div className="bg-white dark:bg-dark-800 rounded-xl shadow-xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="flex-shrink-0 bg-gradient-to-b from-primary-100 to-primary-50 dark:from-dark-700 dark:to-dark-900 p-8 md:p-12 flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <Image
                  src={imageUrl}
                  alt={pokemon.name}
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
            </div>

            <div className="p-6 md:p-8 flex-1">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold capitalize text-dark-900 dark:text-white">
                  {pokemon.name}
                </h1>
                <span className="text-lg font-medium text-primary-600 dark:text-primary-400">
                  #{pokemon.id.toString().padStart(3, '0')}
                </span>
              </div>

              <div className="mt-6">
                <h2 className="text-xl font-semibold text-dark-800 dark:text-dark-200 mb-3">
                  Types
                </h2>
                <div className="flex gap-2">
                  {pokemon.types.map((type: any) => (
                    <TypeBadge key={type.type.name} type={type.type.name} />
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-semibold text-dark-800 dark:text-dark-200 mb-4">
                  Stats
                </h2>
                <div className="space-y-4">
                  {pokemon.stats.map((stat: any) => (
                    <StatBar
                      key={stat.stat.name}
                      name={stat.stat.name}
                      value={stat.base_stat}
                      max={255}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error fetching Pokémon details:', error);
    return notFound();
  }
}
