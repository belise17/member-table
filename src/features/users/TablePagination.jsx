
export default function TablePagination({
  page,
  pageSize,
  total,
  onPageChange,
}) {
  const totalPages = Math.ceil(total / pageSize)

  if (totalPages <= 1) return null

  const pages = []

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      Math.abs(i - page) <= 1
    ) {
      pages.push(i)
    } else if (
      pages[pages.length - 1] !== "..."
    ) {
      pages.push("...")
    }
  }

  return (
    <nav
      aria-label="Table pagination"
      className="mt-6 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="rounded-lg border px-4 py-2 disabled:opacity-40"
      >
        Previous
      </button>

      {pages.map((item, index) =>
        item === "..." ? (
          <span key={`ellipsis-${index}`} className="px-2">
            ...
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            aria-current={page === item ? "page" : undefined}
            className={`rounded-lg border px-4 py-2 ${
              page === item
                ? "border-teal-700 bg-teal-700 text-white"
                : "bg-white hover:bg-teal-50"
            }`}
          >
            {item}
          </button>
        )
      )}

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="rounded-lg border px-4 py-2 disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  )
}
