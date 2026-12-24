import { GROUP_FILL, GROUP_LABEL, SCRIPTS, scriptById } from './data'

/** One script as text: the line, what is behind it, two rounds of reply, the line not to say, and pass marks. */
export function ScriptBlock({ id }: { id: string }) {
  const s = scriptById(id)
  const n = SCRIPTS.findIndex((x) => x.id === id) + 1
  return (
    <div className="border-2 border-ink bg-sheet p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className={`tl-mono border-2 border-ink px-1.5 py-0.5 text-[10.5px] font-bold text-ink ${GROUP_FILL[s.group]}`}>
          {GROUP_LABEL[s.group]}
        </span>
        <h3 className="font-mono text-[16px] font-bold uppercase leading-tight text-ink sm:text-[17px]">
          {n}. {s.title}
        </h3>
      </div>
      <div className="space-y-2.5 text-[16px] leading-relaxed">
        <p className="text-ink-2">
          <span className="tl-mono mr-2 border border-dashed border-ink px-1.5 text-[11px] font-bold text-ink">Usually behind it</span>
          {s.behind}
        </p>
        <p>
          <span className="tl-mono mr-2 bg-mint px-1.5 text-[11px] font-bold">Reply</span>
          {s.reply}
        </p>
        <p>
          <span className="tl-mono mr-2 bg-peach px-1.5 text-[11px] font-bold">Second push</span>
          {s.push}
        </p>
        <p>
          <span className="tl-mono mr-2 bg-mint px-1.5 text-[11px] font-bold">Then</span>
          {s.second}
        </p>
        <p className="text-ink-2">
          <span className="tl-mono mr-2 px-1.5 text-[11px] font-bold text-stamp-red">Never</span>
          <span className="line-through decoration-stamp-red decoration-2">{s.never}</span>
        </p>
        <div>
          <p className="tl-mono mb-1 text-[11px] font-bold">Pass marks</p>
          <ul className="list-disc space-y-1 pl-6 text-[15px]">
            {s.marks.map((m, i) => (
              <li key={m}>
                {m}
                {s.mustPass === i && <span className="tl-mono ml-2 border border-ink bg-peach px-1 text-[10px] font-bold">Must pass</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
