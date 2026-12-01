
export default function ErrorState({ onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-8 text-center"
    >
      <div className="text-4xl">⚠️</div>

      <h2 className="mt-3 text-xl font-bold text-red-700">
        Something went wrong
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        We could not load the members. Check your
        internet connection and try again.
      </p>

      <button
        onClick={onRetry}
        className="mt-5 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
      >
        Try again
      </button>
    </div>
  )
}
