import { prisma } from '@/app/lib/prisma';
import { normalizedPostScore, verdict, approvalReason } from '@/app/lib/scoring';
import { Brain, Camera, Database, Film, Gauge, History, LayoutDashboard, Library, Lock, Megaphone, Send, ShieldAlert, Upload, Wand2, Zap } from 'lucide-react';

function Badge({ children, tone='zinc' }: { children: React.ReactNode; tone?: 'green'|'yellow'|'red'|'blue'|'zinc'|'purple' }) {
  const map = { green:'bg-emerald-500/15 text-emerald-300 border-emerald-500/25', yellow:'bg-amber-500/15 text-amber-300 border-amber-500/25', red:'bg-red-500/15 text-red-300 border-red-500/25', blue:'bg-sky-500/15 text-sky-300 border-sky-500/25', zinc:'bg-zinc-700/40 text-zinc-200 border-zinc-600', purple:'bg-violet-500/15 text-violet-300 border-violet-500/25' };
  return <span className={`badge border ${map[tone]}`}>{children}</span>;
}
function Card({ children, className='' }: { children: React.ReactNode; className?: string }) { return <section className={`card p-5 ${className}`}>{children}</section>; }
function Metric({ label, value, icon: Icon }: any) { return <div className="rounded-2xl bg-zinc-950/55 border border-zinc-800 p-4"><div className="text-xs text-zinc-500 flex gap-2 items-center"><Icon size={14}/>{label}</div><div className="text-2xl font-semibold mt-1">{value}</div></div>; }

export default async function Home() {
  let ideas:any[]=[]; let media:any[]=[]; let shots:any[]=[]; let queue:any[]=[];
  try {
    [ideas, media, shots, queue] = await Promise.all([
      prisma.idea.findMany({ orderBy: { updatedAt: 'desc' } }),
      prisma.mediaAsset.findMany({ orderBy: { updatedAt: 'desc' } }),
      prisma.shotRequest.findMany({ orderBy: { updatedAt: 'desc' } }),
      prisma.releasePost.findMany({ orderBy: { updatedAt: 'desc' } }),
    ]);
  } catch (e) {
    // DB not configured yet. Page still renders installation state.
  }
  const scored = ideas.map(i => ({...i, finalScore: normalizedPostScore(i), finalVerdict: verdict(normalizedPostScore(i)), approvalReasons: approvalReason(i)})).sort((a,b)=>b.finalScore-a.finalScore);
  const top = scored[0];
  const ready = ideas.filter(i => ['READY_FOR_RELEASE','APPROVED','SCHEDULED'].includes(i.status)).length;
  const pending = ideas.filter(i => i.status === 'PENDING_APPROVAL').length;
  const openShots = shots.filter(s => s.status === 'OPEN').length;
  const nav = [
    ['Command','Command Center', LayoutDashboard], ['Story','Story Bible', Lock], ['Scenes','Scene Engine', Film], ['Board','Idea Board', Database], ['Media','Media Library', Library], ['Shots','Shot Requests', Camera], ['Approvals','Pending Approval', ShieldAlert], ['Release','Release Queue', Send], ['Metrics','Live Metrics', Gauge], ['Missions','Physical Missions', Megaphone], ['History','History / Logs', History], ['Agents','Super Agent', Brain]
  ];
  return <main className="min-h-screen flex">
    <aside className="w-72 border-r border-zinc-800 bg-zinc-950/80 p-4 hidden lg:block">
      <div className="flex items-center gap-3 mb-7">
        <div className="h-11 w-11 rounded-2xl bg-zinc-100 text-zinc-950 flex items-center justify-center font-black">FE</div>
        <div><h1 className="font-semibold leading-tight">Final Edit</h1><p className="text-xs text-zinc-500">Soft Hands Director Hub</p></div>
      </div>
      <div className="space-y-1">
        {nav.map(([key,label,Icon]:any) => <div key={key} className={`flex items-center gap-3 rounded-2xl px-3 py-2 text-sm ${key==='Command'?'bg-zinc-100 text-zinc-950':'text-zinc-400 hover:bg-zinc-900'}`}><Icon size={17}/>{label}</div>)}
      </div>
      <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
        <p className="text-xs uppercase tracking-wider text-zinc-500">Active phase</p>
        <p className="font-semibold mt-1">Seed / Contamination</p>
        <p className="text-xs text-zinc-500 mt-2">Autonomous for safe identity, evidence, and BTS. Approval required for story-pouring.</p>
      </div>
    </aside>
    <section className="flex-1 p-4 md:p-8 overflow-hidden">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm text-zinc-500">Railway-style local command system</p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">Command Center</h2>
          <p className="text-zinc-400 mt-2 max-w-3xl">The hub decides what to shoot, edit, hold, approve, deploy, learn from, and escalate without breaking the story release map.</p>
        </div>
        <div className="flex gap-2 flex-wrap"><button className="btn"><Upload size={16}/>Import Media</button><button className="btn btn-ghost"><Wand2 size={16}/>Run Super Agent</button><button className="btn btn-ghost"><Zap size={16}/>One-Click Deploy</button></div>
      </div>

      {!process.env.DATABASE_URL && <Card className="mb-5 border-amber-500/40"><div className="flex gap-3"><ShieldAlert className="text-amber-300"/><div><h3 className="font-semibold">Database not connected</h3><p className="text-sm text-zinc-400 mt-1">Add Railway Postgres DATABASE_URL to .env, then run prisma commands from the README.</p></div></div></Card>}

      <div className="grid grid-cols-2 xl:grid-cols-5 gap-3 mb-5">
        <Metric label="Usable Fuel" value={`${ready}/26`} icon={Gauge}/>
        <Metric label="Media Assets" value={media.length} icon={Library}/>
        <Metric label="Open Shot Requests" value={openShots} icon={Camera}/>
        <Metric label="Pending Approval" value={pending} icon={ShieldAlert}/>
        <Metric label="Release Queue" value={queue.length} icon={Send}/>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <Card className="xl:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-xs uppercase tracking-wider text-zinc-500">Best next deployment</p><h3 className="text-2xl font-semibold mt-1">{top?.title ?? 'Seed data not loaded'}</h3><p className="text-zinc-400 mt-2">{top?.hook ?? 'Run npm run prisma:seed after connecting Railway Postgres.'}</p></div>
            {top && <Badge tone={top.finalScore >= 85 ? 'green' : top.finalScore >= 75 ? 'blue' : top.finalScore >= 65 ? 'yellow' : 'red'}>{top.finalScore}/100 · {top.finalVerdict}</Badge>}
          </div>
          {top && <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            <Metric label="Spoiler" value={top.spoilerLevel} icon={Lock}/><Metric label="Lane" value={String(top.lane).replaceAll('_',' ')} icon={Film}/><Metric label="Approval" value={top.approvalMode==='AUTO_ELIGIBLE'?'Auto OK':'Review'} icon={ShieldAlert}/><Metric label="Account" value={top.account ?? 'TBD'} icon={Send}/>
          </div>}
          <div className="mt-5 rounded-2xl bg-zinc-950/60 border border-zinc-800 p-4">
            <h4 className="font-semibold flex items-center gap-2"><Brain size={17}/>Super Agent diagnosis</h4>
            <p className="text-sm text-zinc-400 mt-2">Current direction: build Soft Hands identity, safe evidence, Gideon ritual imagery, and BTS proof. Do not reveal full graveyard, Harlan ending, exact Dalia/Grayson truth, or final tableau. Real-world missions can be extreme in concept but remain approval-gated before action.</p>
          </div>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wider text-zinc-500">Urgent shot inbox</p>
          <div className="space-y-3 mt-3">{shots.slice(0,4).map(s => <div key={s.id} className="rounded-2xl bg-zinc-950/55 border border-zinc-800 p-3"><div className="flex items-start justify-between gap-2"><h4 className="font-semibold text-sm">{s.title}</h4><Badge tone={s.priority==='Critical'?'red':'yellow'}>{s.priority}</Badge></div><p className="text-xs text-zinc-500 mt-1">{s.reason}</p></div>)}</div>
        </Card>

        <Card className="xl:col-span-3">
          <div className="flex items-center justify-between mb-3"><h3 className="text-xl font-semibold">Idea board / decision table</h3><Badge tone="purple">Story-order protected</Badge></div>
          <div className="overflow-auto rounded-2xl border border-zinc-800"><table className="table w-full text-sm"><thead className="bg-zinc-950/70"><tr><th>Card</th><th>Lane</th><th>Status</th><th>Score</th><th>Approval</th><th>Hook</th></tr></thead><tbody>{scored.map(i => <tr key={i.id} className="hover:bg-zinc-900/60"><td className="font-semibold">{i.title}</td><td>{String(i.lane).replaceAll('_',' ')}</td><td>{String(i.status).replaceAll('_',' ')}</td><td><Badge tone={i.finalScore>=85?'green':i.finalScore>=75?'blue':i.finalScore>=65?'yellow':'red'}>{i.finalScore}</Badge></td><td>{i.approvalReasons.length ? <Badge tone="yellow">Review</Badge> : <Badge tone="green">Auto</Badge>}</td><td className="text-zinc-400 max-w-xl">{i.hook}</td></tr>)}</tbody></table></div>
        </Card>
      </div>
    </section>
  </main>;
}
