import NotificationPanel from "../components/common/NotificationPanel.jsx";
import PostComposer from "../components/feed/PostComposer.jsx";
import PostCard from "../components/feed/PostCard.jsx";
import ProfileSummaryCard from "../components/profile/ProfileSummaryCard.jsx";
import { currentFarmer, notifications, posts, suggestedConnections } from "../data/mockData.js";

export default function HomeFeedPage() {
  return (
    <main className="page-shell grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)_320px]">
      <aside className="space-y-5">
        <ProfileSummaryCard farmer={currentFarmer} />
      </aside>
      <section className="space-y-5">
        <PostComposer farmer={currentFarmer} />
        {posts.map((post) => <PostCard key={post.id} post={post} />)}
      </section>
      <aside className="space-y-5">
        <NotificationPanel notifications={notifications} />
        <section className="card p-5">
          <h2 className="font-bold text-slate-950">People you may know</h2>
          <div className="mt-4 space-y-4">
            {suggestedConnections.slice(0, 2).map((person) => (
              <div key={person.id} className="flex items-center gap-3">
                <img className="h-11 w-11 rounded-full object-cover" src={person.profilePhoto} alt="" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-900">{person.name}</p>
                  <p className="truncate text-xs text-slate-500">{person.headline}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </main>
  );
}
