
import { useEffect } from "react"

import { useUsers } from "./queries"
import SortableHeader from "./SortableHeader"
import TableToolbar from "./TableToolbar"
import TablePagination from "./TablePagination"

import EmptyState from "../../components/EmptyState"
import ErrorState from "../../components/ErrorState"

export default function UsersTable({
  params,
  update,
}) {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
    isPlaceholderData,
    prefetchNextPage,
  } = useUsers(params)

  useEffect(() => {
    if (data) {
      prefetchNextPage()
    }
  }, [
    data,
    params.page,
    params.pageSize,
    params.sortBy,
    params.order,
    params.q,
    params.gender,
  ])

  function handleSort(field) {
    update({
      sortBy: field,
      order:
        params.sortBy === field && params.order === "asc"
          ? "desc"
          : "asc",
    })
  }

  function clearFilters() {
    update({
      q: "",
      gender: "",
      page: 1,
    })
  }

  if (isError && !data) {
    return (
      <ErrorState onRetry={() => refetch()} />
    )
  }

  const users = data?.users || []
  const total = data?.total || 0

  const start = total === 0
    ? 0
    : (params.page - 1) * params.pageSize + 1

  const end = Math.min(
    params.page * params.pageSize,
    total
  )

  return (
    <div>
      <TableToolbar
        params={params}
        update={update}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          Showing <strong>{start}–{end}</strong> of{" "}
          <strong>{total}</strong> members
          {params.q && ` for "${params.q}"`}
        </p>

        {isFetching && (
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
            Updating...
          </span>
        )}
      </div>

      {isError && data && (
        <p role="alert" className="mb-3 text-sm text-red-600">
          Refresh failed. Showing previously loaded data.
          <button
            onClick={() => refetch()}
            className="ml-2 underline"
          >
            Retry
          </button>
        </p>
      )}

      {isLoading ? (
        <div className="overflow-hidden rounded-xl border bg-white p-6">
          <div className="animate-pulse space-y-5">
            {Array.from({ length: params.pageSize }).map((_, i) => (
              <div
                key={i}
                className="h-8 rounded bg-slate-200"
              />
            ))}
          </div>
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-xl border bg-white">
          <EmptyState onClear={clearFilters} />
        </div>
      ) : (
        <div
          className={`table-container rounded-xl border border-slate-200 bg-white ${
            isPlaceholderData ? "opacity-60" : ""
          }`}
        >
          <table className="members-table">
            <caption className="sr-only">
              Abanyamuryango directory
            </caption>

            <thead>
              <tr>
                <th scope="col">#</th>

                <SortableHeader
                  label="Name"
                  field="firstName"
                  sortBy={params.sortBy}
                  order={params.order}
                  onSort={handleSort}
                />

                <th scope="col">Email</th>
                <th scope="col">Phone</th>

                <SortableHeader
                  label="Age"
                  field="age"
                  sortBy={params.sortBy}
                  order={params.order}
                  onSort={handleSort}
                />

                <th scope="col">Gender</th>
                <th scope="col">Company</th>
                <th scope="col">City</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td>
                    {(params.page - 1) * params.pageSize +
                      index + 1}
                  </td>

                  <th scope="row" className="font-semibold text-slate-800">
                    {user.firstName} {user.lastName}
                  </th>

                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.age}</td>

                  <td>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        user.gender === "female"
                          ? "bg-pink-100 text-pink-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {user.gender}
                    </span>
                  </td>

                  <td>{user.company?.name || "—"}</td>
                  <td>{user.address?.city || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TablePagination
        page={params.page}
        pageSize={params.pageSize}
        total={total}
        onPageChange={(page) => update({ page })}
      />
    </div>
  )
}
