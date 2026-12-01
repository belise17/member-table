
import { useEffect, useState } from "react"
import { useDebounce } from "../../hooks/useDebounce"

export default function TableToolbar({
  params,
  update,
}) {
  const [search, setSearch] = useState(params.q)

  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    if (debouncedSearch !== params.q) {
      update({
        q: debouncedSearch,
        gender: "",
      })
    }
  }, [debouncedSearch])

  function handleGenderChange(value) {
    setSearch("")
    update({
      gender: value,
      q: "",
    })
  }

  function handlePageSizeChange(value) {
    update({
      pageSize: Number(value),
    })
  }

  function clearSearch() {
    setSearch("")
    update({
      q: "",
      gender: "",
    })
  }

  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full lg:max-w-md">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or email..."
          aria-label="Search members"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 outline-none focus:border-teal-500"
        />

        {search && (
          <button
            onClick={clearSearch}
            aria-label="Clear search"
            className="absolute right-4 top-3 text-slate-500"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          value={params.gender}
          onChange={(e) => handleGenderChange(e.target.value)}
          aria-label="Filter by gender"
          className="rounded-xl border border-slate-200 bg-white px-4 py-3"
        >
          <option value="">All genders</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
        </select>

        <select
          value={params.pageSize}
          onChange={(e) => handlePageSizeChange(e.target.value)}
          aria-label="Members per page"
          className="rounded-xl border border-slate-200 bg-white px-4 py-3"
        >
          <option value="10">10 per page</option>
          <option value="20">20 per page</option>
          <option value="50">50 per page</option>
        </select>
      </div>

      {(params.q || params.gender) && (
        <p className="text-xs text-slate-500">
          Search and gender filter cannot be combined
          with this API.
        </p>
      )}
    </div>
  )
}
