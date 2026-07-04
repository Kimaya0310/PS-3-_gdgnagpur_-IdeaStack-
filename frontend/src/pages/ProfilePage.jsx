import { Eye, Languages, MapPin, Sprout, UsersRound } from "lucide-react";
import SectionHeader from "../components/common/SectionHeader.jsx";
import StatCard from "../components/common/StatCard.jsx";
import { currentFarmer } from "../data/mockData.js";

export default function ProfilePage() {
  return (
    <main className="page-shell space-y-5">
      <SectionHeader title="Farmer Profile" description="A LinkedIn-style profile focused on crops, expertise, and farming credibility." />
      <section className="card overflow-hidden">
        <img className="h-44 w-full object-cover sm:h-56" src={currentFarmer.coverPhoto} alt="Farm cover" />
        <div className="px-5 pb-6 sm:px-7">
          <img className="-mt-14 h-28 w-28 rounded-full border-4 border-white object-cover shadow-card" src={currentFarmer.profilePhoto} alt={`${currentFarmer.name} profile`} />
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-950">{currentFarmer.name}</h1>
              <p className="mt-2 text-base text-slate-700">{currentFarmer.headline}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-500"><MapPin size={16} aria-hidden="true" /> {currentFarmer.village}, {currentFarmer.state}</p>
            </div>
            <button className="focus-ring h-11 rounded-lg bg-primary px-5 text-sm font-bold text-white hover:bg-green-800" type="button">Edit profile</button>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={UsersRound} label="Connections" value={currentFarmer.connections} />
        <StatCard icon={Eye} label="Profile views" value={currentFarmer.profileViews} />
        <StatCard icon={Sprout} label="Experience" value={currentFarmer.experience} />
      </section>
      <section className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <article className="card p-6">
          <h2 className="text-lg font-bold text-slate-950">AI generated summary</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{currentFarmer.summary}</p>
        </article>
        <article className="card p-6">
          <h2 className="text-lg font-bold text-slate-950">Farming details</h2>
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Crops</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {currentFarmer.crops.map((crop) => <span key={crop} className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-primary">{crop}</span>)}
              </div>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500"><Languages size={15} aria-hidden="true" /> Languages</p>
              <p className="mt-2 text-sm text-slate-700">{currentFarmer.languages.join(", ")}</p>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
