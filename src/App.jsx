
import UsersTable from "./features/users/UsersTable"
import { useTableParams } from "./hooks/useTableParams"

export default function App() {
  const { params, update } = useTableParams()

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-teal-800">
              Abanyamuryango
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Kigali Cooperative Management System
            </p>
          </div>

          <div className="rounded-xl bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800">
            Members Directory
          </div>
        </div>
      </header>

      <main className="dashboard-content mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Members Overview
          </h2>

          <p className="mt-2 text-slate-500">
            Manage, search and explore cooperative members.
          </p>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <UsersTable
            params={params}
            update={update}
          />
        </section>

        <footer className="mt-8 text-center text-sm text-slate-400">
          © 2026 Abanyamuryango. All rights reserved.
        </footer>
      </main>
    </div>
  )
}
