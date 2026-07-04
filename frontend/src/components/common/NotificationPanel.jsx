import { Bell } from "lucide-react";

export default function NotificationPanel({ notifications }) {
  return (
    <section className="card p-5">
      <div className="flex items-center gap-2">
        <Bell size={18} className="text-primary" aria-hidden="true" />
        <h2 className="font-bold text-slate-950">Notifications</h2>
      </div>
      <div className="mt-4 space-y-3">
        {notifications.map((notification) => (
          <div key={notification} className="rounded-lg bg-slate-50 p-3 text-sm leading-5 text-slate-700">
            {notification}
          </div>
        ))}
      </div>
    </section>
  );
}
