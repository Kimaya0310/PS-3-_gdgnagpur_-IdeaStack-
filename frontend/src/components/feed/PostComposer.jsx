import { Bot, Image, PenLine } from "lucide-react";

export default function PostComposer({ farmer }) {
  return (
    <section className="card p-4 sm:p-5">
      <div className="flex gap-3">
        <img className="h-11 w-11 rounded-full object-cover" src={farmer.profilePhoto} alt="" />
        <button className="focus-ring flex min-h-11 flex-1 items-center rounded-lg border border-slate-300 px-4 text-left text-sm font-medium text-slate-500 hover:border-primary hover:bg-green-50" type="button">
          Share an update from your farm
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button className="focus-ring flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-green-50 hover:text-primary" type="button">
          <PenLine size={18} aria-hidden="true" /> Post
        </button>
        <button className="focus-ring flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-green-50 hover:text-primary" type="button">
          <Image size={18} aria-hidden="true" /> Photo
        </button>
        <button className="focus-ring flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-green-50 hover:text-primary" type="button">
          <Bot size={18} aria-hidden="true" /> AI
        </button>
      </div>
    </section>
  );
}
