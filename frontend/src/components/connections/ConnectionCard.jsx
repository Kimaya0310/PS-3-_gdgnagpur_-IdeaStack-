import { MapPin, UserPlus } from "lucide-react";

export default function ConnectionCard({ connection }) {
  return (
    <article className="card p-5">
      <div className="flex items-start gap-4">
        <img className="h-16 w-16 rounded-full object-cover" src={connection.profilePhoto} alt={`${connection.name} profile`} />
        <div className="min-w-0 flex-1">
          <h2 className="font-bold text-slate-950">{connection.name}</h2>
          <p className="mt-1 text-sm leading-5 text-slate-600">{connection.headline}</p>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
            <MapPin size={14} aria-hidden="true" /> {connection.location}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {connection.crops.map((crop) => (
              <span key={crop} className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-primary">{crop}</span>
            ))}
          </div>
          <p className="mt-3 text-xs font-medium text-slate-500">{connection.matchReason}</p>
        </div>
      </div>
      <button className="focus-ring mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-primary px-4 text-sm font-bold text-primary hover:bg-green-50" type="button">
        <UserPlus size={17} aria-hidden="true" /> Connect
      </button>
    </article>
  );
}
