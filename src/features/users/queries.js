
import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"

import { fetchUsers } from "../../api/users"

export const userKeys = {
  all: ["users"],
  lists: () => [...userKeys.all, "list"],
  list: (params) => [...userKeys.lists(), params],
}

export function useUsers(params) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: userKeys.list(params),
    queryFn: ({ signal }) =>
      fetchUsers({ ...params, signal }),
    placeholderData: (previousData) => previousData,
    staleTime: 30000,
  })

  function prefetchNextPage() {
    if (!query.data) return

    const totalPages = Math.ceil(
      query.data.total / params.pageSize
    )

    if (params.page < totalPages) {
      const nextParams = {
        ...params,
        page: params.page + 1,
      }

      queryClient.prefetchQuery({
        queryKey: userKeys.list(nextParams),
        queryFn: ({ signal }) =>
          fetchUsers({ ...nextParams, signal }),
      })
    }
  }

  return {
    ...query,
    prefetchNextPage,
  }
}
