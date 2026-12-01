
import { api } from "./client"

const FIELDS = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "age",
  "gender",
  "company",
  "address",
].join(",")

const firstNames = [
  "Uwase", "Niyonsenga", "Mugisha", "Ingabire",
  "Habimana", "Mukamana", "Tuyishime", "Uwamahoro",
  "Nkurunziza", "Ishimwe", "Mutesi", "Irakoze",
  "Dusenge", "Manzi", "Umutesi", "Nshimiyimana",
]

const lastNames = [
  "Belise", "Diane", "Kevin", "Alice", "Patrick",
  "Grace", "Eric", "Sandrine", "David", "Divine",
  "Aline", "Emmanuel", "Olive",
]

const companies = [
  "Kigali Cooperative",
  "Rwanda Farmers Cooperative",
  "Umurenge SACCO",
  "Abanyamuryango SACCO",
  "Agri Rwanda Ltd",
  "Imbaraga Cooperative",
  "Duhuze Cooperative",
  "Twitezimbere Ltd",
]

const cities = [
  "Kigali",
  "Huye",
  "Musanze",
  "Rubavu",
  "Muhanga",
  "Rwamagana",
  "Nyagatare",
  "Rusizi",
  "Nyamata",
  "Karongi",
  "Nyanza",
  "Gicumbi",
]

export async function fetchUsers({
  page = 1,
  pageSize = 10,
  sortBy = "firstName",
  order = "asc",
  q = "",
  gender = "",
  signal,
}) {
  const skip = (page - 1) * pageSize

  let endpoint = "/users"

  let params = {
    limit: pageSize,
    skip,
    select: FIELDS,
    sortBy,
    order,
  }

  if (q.trim()) {
    endpoint = "/users/search"
    params = { ...params, q: q.trim() }
  } else if (gender) {
    endpoint = "/users/filter"
    params = {
      ...params,
      key: "gender",
      value: gender,
    }
  }

  const { data } = await api.get(endpoint, {
    params,
    signal,
  })

  const rwandanUsers = data.users.map((user) => {
    const index = user.id - 1

    const firstName = firstNames[index % firstNames.length]

    const lastName =
      lastNames[Math.floor(index / firstNames.length) % lastNames.length]

    const email =
      `${firstName.toLowerCase()}.${lastName.toLowerCase()}${user.id}@example.rw`

    const phone =
      `+250 78${String(user.id).padStart(7, "0")}`

    const company =
      companies[index % companies.length]

    const city =
      cities[index % cities.length]

    return {
      ...user,
      firstName,
      lastName,
      email,
      phone,
      company: {
        ...user.company,
        name: company,
      },
      address: {
        ...user.address,
        city,
        country: "Rwanda",
      },
    }
  })

  return {
    ...data,
    users: rwandanUsers,
  }
}

export async function fetchUser(id, { signal } = {}) {
  const { data } = await api.get(`/users/${id}`, {
    signal,
  })

  return data
}
