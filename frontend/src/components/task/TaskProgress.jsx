export default function TaskProgress({ current, total }) {
  if (total == 0) {
    return null;
  }

  return (
    <div className="mb-4 border-b border-gray-300 pb-3">
      <p className="text-lg font-semibold text-gray-900">
        Užduotis {current} iš {total}
      </p>
    </div>
  );
}
