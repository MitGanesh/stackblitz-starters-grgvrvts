'use client';

// import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function PokemonCard({
  pokemon,
}: {
  pokemon: { name: string; url: string };
}) {
  const router = useRouter();
  const id = pokemon.url.split('/').slice(-2, -1)[0];
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  const handleRedirect = () => {
    router.push(`/${pokemon.name}`);
  };

  // return (
  //   <Link href={`/${pokemon.name}`}>
  //     <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden">
  //       <div className="bg-gradient-to-b from-primary-50 to-primary-100 dark:from-dark-700 dark:to-dark-800 p-6">
  //         <div className="flex justify-center">
  //           <Image
  //             src={imageUrl}
  //             alt={pokemon.name}
  //             width={150}
  //             height={150}
  //             className="object-contain drop-shadow-lg transform hover:scale-110 transition-transform duration-300"
  //           />
  //         </div>
  //       </div>
  //       <div className="p-4">
  //         <h3 className="text-center text-lg font-semibold capitalize text-dark-900 dark:text-white">
  //           {pokemon.name}
  //         </h3>
  //         <p className="text-center text-sm text-primary-600 dark:text-primary-400">
  //           #{id.padStart(3, '0')}
  //         </p>
  //       </div>
  //     </div>
  //   </Link>
  // );
  return (
    <div
      className="bg-white dark:bg-dark-800 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
      onClick={handleRedirect}
    >
      <div className="bg-gradient-to-b from-primary-50 to-primary-100 dark:from-dark-700 dark:to-dark-800 p-6">
        <div className="flex justify-center">
          <Image
            src={imageUrl}
            alt={pokemon.name}
            width={150}
            height={150}
            className="object-contain drop-shadow-lg transform hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-center text-lg font-semibold capitalize text-dark-900 dark:text-white">
          {pokemon.name}
        </h3>
        <p className="text-center text-sm text-primary-600 dark:text-primary-400">
          #{id.padStart(3, '0')}
        </p>
      </div>
    </div>
  );
}
