import { Sprout } from "lucide-react";

export default function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-card">
        <Sprout size={23} aria-hidden="true" />
      </div>
      {!compact && (
        <div>
          <p className="text-base font-bold leading-tight text-slate-950">KisanConnect AI</p>
          <p className="hidden text-xs text-slate-500 sm:block">Network for farmers</p>
        </div>
      )}
    </div>
  );
}
