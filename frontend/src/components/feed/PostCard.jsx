import { Heart, MessageCircle, Repeat2, Send } from "lucide-react";
import { formatRelativeTime } from "../../utils/formatters.js";

export default function PostCard({ post }) {
  return (
    <article className="card overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-3">
          <img className="h-12 w-12 rounded-full object-cover" src={post.author.profilePhoto} alt={`${post.author.name} profile`} />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-bold text-slate-950">{post.author.name}</h2>
            <p className="truncate text-xs text-slate-500">{post.author.headline}</p>
            <p className="mt-1 text-xs text-slate-400">{formatRelativeTime(post.timestamp)} ago</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-700">{post.content}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="text-sm font-semibold text-primary">{tag}</span>
          ))}
        </div>
      </div>
      {post.image && <img className="max-h-96 w-full object-cover" src={post.image} alt="Farm update" />}
      <div className="px-5 py-3 text-xs text-slate-500">
        {post.likes} likes · {post.comments.length} comments · {post.shares} shares
      </div>
      <div className="grid grid-cols-4 border-t border-slate-100 px-2 py-2">
        {[
          { label: "Like", icon: Heart },
          { label: "Comment", icon: MessageCircle },
          { label: "Repost", icon: Repeat2 },
          { label: "Share", icon: Send }
        ].map((item) => (
          <button key={item.label} className="focus-ring flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-green-50 hover:text-primary" type="button">
            <item.icon size={18} aria-hidden="true" />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        ))}
      </div>
    </article>
  );
}
