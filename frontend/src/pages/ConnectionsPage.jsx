import { Filter, Search, UsersRound } from "lucide-react";
import ConnectionCard from "../components/connections/ConnectionCard.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { suggestedConnections } from "../data/mockData.js";

export default function ConnectionsPage() {
  return (
    <main className="page-shell space-y-5">
      <SectionHeader
        title="Connections"
        description="Discover farmers by crop, location, and shared practices using mock smart recommendations."
        action={<button className="focus-ring flex h-11 items-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-bold text-slate-700 hover:border-primary hover:bg-green-50 hover:text-primary" type="button"><Filter size={17} aria-hidden="true" /> Filter</button>}
      />
      <section className="card p-4">
        <label className="flex h-11 items-center gap-2 rounded-lg bg-slate-100 px-3 text-slate-500">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search connections</span>
          <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder="Search by farmer, crop, village, or state" />
        </label>
      </section>
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {suggestedConnections.map((connection) => <ConnectionCard key={connection.id} connection={connection} />)}
      </section>
      <section className="card p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-primary"><UsersRound size={20} aria-hidden="true" /></div>
          <div>
            <h2 className="font-bold text-slate-950">Smart matching preview</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">Later, this page can recommend farmers from Firestore using crop overlap, location proximity, and language preferences.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
