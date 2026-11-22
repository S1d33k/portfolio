const systems = [
  {
    name: "FRONTEND",
    technology: "React.js",
    status: "ONLINE",
  },
  {
    name: "BACKEND",
    technology: "Node.js",
    status: "ONLINE",
  },
  {
    name: "AUTOMATION",
    technology: "Python",
    status: "ACTIVE",
  },
  {
    name: "SECURITY",
    technology: "Penetration Testing",
    status: "ACTIVE",
  },
];

export default function SystemOverview() {
  return (
    <div className="relative">
      <div className="absolute -inset-10 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113] shadow-2xl">
        {/* top bar */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              System Overview
            </span>
          </div>

          <span className="font-mono text-[10px] text-zinc-700">
            SYS_001
          </span>
        </div>

        {/* systems */}
        <div className="divide-y divide-zinc-800/80">
          {systems.map((system) => (
            <div
              key={system.name}
              className="flex items-center justify-between gap-4 px-5 py-5 transition hover:bg-zinc-900/60"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-600">
                  {system.name}
                </p>

                <p className="mt-1 text-sm font-medium text-zinc-200">
                  {system.technology}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/80">
                  {system.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* footer */}
        <div className="grid grid-cols-3 border-t border-zinc-800 bg-zinc-950/40">
          {["BUILD", "SECURE", "AUTOMATE"].map((item) => (
            <div
              key={item}
              className="border-r border-zinc-800 py-4 text-center last:border-r-0"
            >
              <span className="font-mono text-[9px] tracking-[0.18em] text-zinc-600">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}