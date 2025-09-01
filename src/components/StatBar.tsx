export default function StatBar({
  name,
  value,
  max = 100,
}: {
  name: string;
  value: number;
  max?: number;
}) {
  const percentage = Math.min(100, (value / max) * 100);

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="capitalize text-dark-700 dark:text-dark-300">
          {name}
        </span>
        <span className="font-medium text-dark-900 dark:text-white">
          {value}
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-dark-600 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-primary-400 to-primary-600 h-2 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
