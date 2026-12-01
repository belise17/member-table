
export default function SortableHeader({
  label,
  field,
  sortBy,
  order,
  onSort,
}) {
  const active = sortBy === field

  const ariaSort = active
    ? order === "asc"
      ? "ascending"
      : "descending"
    : "none"

  return (
    <th aria-sort={ariaSort}>
      <button
        type="button"
        onClick={() => onSort(field)}
        className="flex items-center gap-2 font-semibold hover:text-teal-700"
      >
        {label}

        <span className="text-teal-600">
          {active ? (order === "asc" ? "↑" : "↓") : "↕"}
        </span>
      </button>
    </th>
  )
}
