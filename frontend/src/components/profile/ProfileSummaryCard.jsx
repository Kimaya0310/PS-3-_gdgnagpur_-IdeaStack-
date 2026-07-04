import { MapPin } from "lucide-react";

export default function ProfileSummaryCard({ farmer }) {
  return (
    <section className="card overflow-hidden">
      <img className="h-20 w-full object-cover" src={farmer.coverPhoto} alt="Farm field cover" />
      <div className="-mt-9 px-5 pb-5">
        <img className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-card" src={farmer.profilePhoto} alt={`${farmer.name} profile`} />
        <h2 className="mt-3 text-xl font-bold text-slate-950">{farmer.name}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">{farmer.headline}</p>
        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} aria-hidden="true" />
          {farmer.village}, {farmer.state}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm">
          <div>
            <p className="font-bold text-slate-950">{farmer.connections}</p>
            <p className="text-slate-500">Connections</p>
          </div>
          <div>
            <p className="font-bold text-slate-950">{farmer.profileViews}</p>
            <p className="text-slate-500">Profile views</p>
          </div>
        </div>
      </div>
    </section>
  );
}
