
export default function EmptyState({ onClear }) {
  return (
    <div className="py-16 text-center">
      <div className="mb-3 text-5xl">🔎</div>

      <h2 className="text-xl font-bold text-slate-800">
        No members found
      </h2>

      <p className="mt-2 text-slate-500">
        Try another search or clear your filters.
      </p>

      <button
        onClick={onClear}
        className="mt-5 rounded-lg bg-teal-700 px-5 py-2 text-white hover:bg-teal-800"
      >
        Clear search and filters
      </button>
    </div>
  )
}
