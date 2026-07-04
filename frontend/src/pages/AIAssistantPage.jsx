import { Bot, Send, Sparkles } from "lucide-react";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { aiPrompts, assistantMessages } from "../data/mockData.js";

export default function AIAssistantPage() {
  return (
    <main className="page-shell space-y-5">
      <SectionHeader title="AI Assistant" description="Mock Gemini-style farming assistant UI. API integration comes in a later module." />
      <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="card flex min-h-[620px] flex-col overflow-hidden">
          <div className="border-b border-slate-200 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white"><Bot size={22} aria-hidden="true" /></div>
              <div>
                <h2 className="font-bold text-slate-950">Kisan AI</h2>
                <p className="text-sm text-slate-500">Crop guidance, schemes, translation, and post help</p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-5">
            {assistantMessages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[82%] rounded-lg px-4 py-3 text-sm leading-6 ${message.sender === "user" ? "bg-primary text-white" : "bg-white text-slate-700 shadow-sm"}`}>{message.text}</div>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-200 p-4">
            <div className="flex gap-3">
              <input className="h-11 flex-1 rounded-lg border border-slate-300 px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-green-100" placeholder="Ask a farming question" />
              <button className="focus-ring flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white hover:bg-green-800" type="button" aria-label="Send message"><Send size={19} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
        <aside className="card p-5">
          <div className="flex items-center gap-2"><Sparkles size={18} className="text-primary" aria-hidden="true" /><h2 className="font-bold text-slate-950">Suggested prompts</h2></div>
          <div className="mt-4 space-y-3">
            {aiPrompts.map((prompt) => <button key={prompt} className="focus-ring w-full rounded-lg border border-slate-200 p-3 text-left text-sm font-medium text-slate-700 hover:border-primary hover:bg-green-50" type="button">{prompt}</button>)}
          </div>
        </aside>
      </section>
    </main>
  );
}
