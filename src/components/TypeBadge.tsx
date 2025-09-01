const typeColors: Record<string, string> = {
  normal: 'bg-gray-400 dark:bg-gray-600',
  fire: 'bg-red-500 dark:bg-red-600',
  water: 'bg-blue-500 dark:bg-blue-600',
  electric: 'bg-yellow-400 dark:bg-yellow-500',
  grass: 'bg-green-500 dark:bg-green-600',
  ice: 'bg-cyan-300 dark:bg-cyan-500',
  fighting: 'bg-red-700 dark:bg-red-800',
  poison: 'bg-purple-500 dark:bg-purple-600',
  ground: 'bg-amber-500 dark:bg-amber-600',
  flying: 'bg-indigo-400 dark:bg-indigo-500',
  psychic: 'bg-pink-500 dark:bg-pink-600',
  bug: 'bg-lime-500 dark:bg-lime-600',
  rock: 'bg-amber-700 dark:bg-amber-800',
  ghost: 'bg-violet-500 dark:bg-violet-600',
  dragon: 'bg-gradient-to-r from-purple-600 to-red-500',
  dark: 'bg-gray-700 dark:bg-gray-800',
  steel: 'bg-gray-400 dark:bg-gray-500',
  fairy: 'bg-pink-300 dark:bg-pink-400',
};

export default function TypeBadge({ type }: { type: string }) {
  const bgColor = typeColors[type] || 'bg-gray-300 dark:bg-gray-500';

  return (
    <span
      className={`${bgColor} text-white text-sm font-medium px-3 py-1 rounded-full capitalize shadow-sm`}
    >
      {type}
    </span>
  );
}
