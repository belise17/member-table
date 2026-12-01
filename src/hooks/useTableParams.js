
import { useSearchParams } from "react-router-dom"

const DEFAULTS = {
  page: 1,
  pageSize: 10,
  sortBy: "firstName",
  order: "asc",
  q: "",
  gender: "",
}

export function useTableParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const page = Math.max(
    1,
    Number(searchParams.get("page")) || DEFAULTS.page
  )

  const pageSize = [10, 20, 50].includes(
    Number(searchParams.get("pageSize"))
  )
    ? Number(searchParams.get("pageSize"))
    : DEFAULTS.pageSize

  const sortBy = searchParams.get("sortBy") || DEFAULTS.sortBy
  const order = searchParams.get("order") === "desc" ? "desc" : "asc"
  const q = searchParams.get("q") || ""
  const gender = searchParams.get("gender") || ""

  function update(changes) {
    const next = {
      page,
      pageSize,
      sortBy,
      order,
      q,
      gender,
      ...changes,
    }

    if (!("page" in changes)) {
      next.page = 1
    }

    const params = new URLSearchParams()

    Object.entries(next).forEach(([key, value]) => {
      if (value !== "" && value !== DEFAULTS[key]) {
        params.set(key, String(value))
      }
    })

    setSearchParams(params)
  }

  return {
    params: {
      page,
      pageSize,
      sortBy,
      order,
      q,
      gender,
    },
    update,
  }
}
