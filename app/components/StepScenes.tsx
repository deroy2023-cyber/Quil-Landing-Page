import Image from "next/image";

/* The same document carries the four-step story. Motion is in scenes.css. */

function Workbench({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`scene workbench ${className}`}>{children}</div>;
}

/* A studio's own proposal template: four pages in its house style (cobalt, Swiss-grid). */
function TemplateStack({ client = false }: { client?: boolean }) {
  const fill = (v: string) => (client ? <span className="pt-fill">{v}</span> : "—");
  return (
    <div className="pt-stack" aria-hidden="true">
      <div className="pt-page pt-p4">
        <div className="pt-side">
          <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.5" /></svg>
          <svg viewBox="0 0 20 20"><rect x="4" y="4" width="12" height="12" /></svg>
          <svg viewBox="0 0 20 20"><path d="M10 3.5 17 16.5H3z" /></svg>
        </div>
        <div className="pt-body">
          <p className="pt-h">Investment</p>
          <div className="pt-rule" /><div className="pt-rule pt-short" /><div className="pt-rule" />
          <p className="pt-total"><span>Total</span><span>{fill("8,000")}</span></p>
        </div>
      </div>
      <div className="pt-page pt-p3">
        <p className="pt-h">Timeline</p>
        {client && <p className="pt-launch">Launch {fill("10 March")}</p>}
        <div className="pt-grid">{Array.from({ length: 24 }, (_, k) => <span key={k} />)}</div>
        <div className="pt-bars"><span style={{ ["--a" as string]: 0, ["--b" as string]: 3 }} /><span style={{ ["--a" as string]: 2, ["--b" as string]: 4 }} /><span style={{ ["--a" as string]: 4, ["--b" as string]: 2 }} /></div>
      </div>
      <div className="pt-page pt-p2">
        <div className="pt-p2-top">
          <svg className="pt-down" viewBox="0 0 20 40"><path d="M10 2v34M3 29l7 7 7-7" /></svg>
          <p className="pt-h">Scope<br />and approach</p>
        </div>
        <div className="pt-row"><b>01</b><span>Discovery</span></div>
        <div className="pt-row"><b>02</b><span>Design</span></div>
        <div className="pt-row"><b>03</b><span>Build</span></div>
      </div>
      <div className="pt-page pt-p1">
        <p className="pt-studio"><span className="pt-mark" />Northfold<br />Studio</p>
        <p className="pt-title">Proposal</p>
        <p className="pt-sub">Website build<br />prepared for {fill("Acme Corp")}</p>
        <svg className="pt-arrow" viewBox="0 0 40 40"><path d="M6 6 33 33M14 33h19V14" /></svg>
        <p className="pt-foot">2026</p>
      </div>
      {!client && <span className="pt-port pt-port-out" />}
    </div>
  );
}

/* The template plugged into Quil. Step 1 shows it on its own; step 2 (call) moves the stack down and smaller
 * and adds a Call port so the transcript can plug in above it. */
function Plugged({ call = false }: { call?: boolean }) {
  return (
    <>
      <TemplateStack />
      <svg className="pt-wire" viewBox="0 0 100 82" preserveAspectRatio="none" aria-hidden="true">
        {call ? (
          <>
            <path className="pt-wire-tpl" d="M57 64 H59 Q61.5 64 61.5 61.5 V44.8 Q61.5 42.3 64 42.3 H66" pathLength={1} />
            <path className="pt-wire-call" d="M57 18 H59 Q61.5 18 61.5 20.5 V37.25 Q61.5 39.75 64 39.75 H66" pathLength={1} />
          </>
        ) : (
          <path className="pt-wire-tpl" d="M40 34.5 H47 Q50 34.5 50 36.5 V37.2 Q50 39.2 53 39.2 H63" pathLength={1} />
        )}
      </svg>
      <div className="pt-node">
        {call ? <><span className="pt-port pt-port-call" /><span className="pt-port pt-port-tpl" /></> : <span className="pt-port pt-port-in" />}
        <div className="pt-node-head">
          <Image src="/quil-logo.png" width={28} height={28} alt="" className="pt-node-logo" />
          <span>Quil</span><span className="pt-node-more">···</span>
        </div>
        {call && <div className="pt-node-row"><span>Call</span><span className="pt-state"><span className="pt-none">—</span><span className="pt-got">transcript.md</span></span></div>}
        <div className="pt-node-row"><span>Template</span><span>proposal.html</span></div>
        <div className="pt-node-row"><span>Pages</span><span>4</span></div>
        <div className="pt-node-row"><span>Status</span><span className="pt-state"><span className="pt-wait">Waiting</span><span className="pt-ok">Connected</span></span></div>
      </div>
    </>
  );
}

export function SceneDesign() {
  return (
    <Workbench className="scene-design">
      <Plugged />
      <p className="work-status"><span className="work-status-dot" />Saved as your template</p>
    </Workbench>
  );
}

/* Words travel from the call (mid-left) up to transcript.md (top middle, already on screen), land loosely in it (o: start offset at the waveform, s: scattered offset + tilt, d: emit delay),
 * then line up as transcript.md, which gets wired into Quil. Offsets are from each word's final slot, in cqw. */
type CallWord = { t: string; key?: boolean; o: [number, number]; s: [number, number, number]; d: number };
const CALL_ROWS: CallWord[][] = [
  [{ t: "Hi,", o: [-7.5, 26.95], s: [14.6, 1, -6], d: 1300 }, { t: "Acme Corp", key: true, o: [-13.3, 26.95], s: [-3.6, 4.5, 4], d: 800 }, { t: "here.", o: [-19.7, 26.95], s: [-4.4, 10.5, 8], d: 2300 }],
  [{ t: "We need a", o: [-9.6, 23.85], s: [11.6, 5.2, -3], d: 1800 }, { t: "new website", key: true, o: [-18.15, 23.85], s: [-3.3, -1.6, -5], d: 1050 }],
  [{ t: "live by", o: [-8.9, 20.85], s: [12.6, -2, 6], d: 2550 }, { t: "10 March", key: true, o: [-15.75, 20.85], s: [-6.9, 1.9, 3], d: 1550 }],
  [{ t: "budget", o: [-8.55, 17.75], s: [0.6, 2.3, -7], d: 2050 }, { t: "around 8k", key: true, o: [-15.4, 17.75], s: [6.8, 1.8, 5], d: 2800 }],
];
const WAVE = [0.35, 0.6, 0.45, 0.85, 0.55, 1, 0.7, 0.4, 0.9, 0.5, 0.75, 0.35, 0.65, 0.95, 0.5, 0.3, 0.6, 0.4];

export function SceneCall() {
  let n = 0;
  return (
    <Workbench className="scene-call">
      <Plugged call />
      <div className="tw-call" aria-hidden="true">
        <span className="tw-phone">
          <svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
        </span>
        <span className="tw-wave">{WAVE.map((h, k) => <i key={k} style={{ ["--h" as string]: h, ["--w" as string]: `${(k * 173) % 500}ms` }} />)}</span>
      </div>
      <div className="tw-transcript" aria-hidden="true">
        <div className="tw-frame"><div className="tw-head"><span>transcript.md</span><span>12:04</span></div></div>
        <div className="tw-lines">
          {CALL_ROWS.map((row, r) => (
            <div className="tw-row" key={r}>
              {row.map((w) => {
                const a = n++;
                const style = {
                  "--ox": `${w.o[0]}cqw`, "--oy": `${w.o[1]}cqw`,
                  "--sx": `${w.s[0]}cqw`, "--sy": `${w.s[1]}cqw`, "--sr": `${w.s[2]}deg`,
                  "--d": `${w.d}ms`, "--a": `${a * 55}ms`, "--k": `${a * 70}ms`,
                } as React.CSSProperties;
                return <span key={w.t} className={`tw-word${w.key ? " is-key" : ""}`} style={style}>{w.t}</span>;
              })}
            </div>
          ))}
        </div>
        <span className="pt-port tw-port" />
      </div>
    </Workbench>
  );
}

/* Review: a terminal session, Quil and the user talking back and forth. t = when the line appears (ms). */
type CliLine = { who: "$" | "quil" | "sub" | "you" | "ok"; text: string; t: number };
const GLYPH = { "$": "$", quil: "●", sub: "", you: ">", ok: "✓" } as const;
const CLI: CliLine[] = [
  { who: "$", text: "quil draft proposal", t: 500 },
  { who: "quil", text: "Reading transcript.md: 8 details found.", t: 1700 },
  { who: "quil", text: "Launch is in March. The 3rd or the 10th?", t: 2500 },
  { who: "you", text: "10th", t: 3300 },
  { who: "quil", text: "Use your usual 50% deposit? (y/n)", t: 4000 },
  { who: "you", text: "y", t: 4800 },
  { who: "quil", text: "Contact form: part of the build, or an add-on?", t: 5400 },
  { who: "you", text: "add-on", t: 6200 },
  { who: "quil", text: "Draft ready. Approve the text? (y/n)", t: 6900 },
  { who: "you", text: "y", t: 7700 },
  { who: "ok", text: "Text approved. No PDF yet. Say print when you’re ready.", t: 8300 },
];

function CliLines({ lines }: { lines: CliLine[] }) {
  return lines.map((l, i) => {
    const typed = l.who === "you" || l.who === "$";
    return (
      <p key={i} className={`cli-line cli-${l.who === "$" ? "cmd" : l.who}`} style={{ ["--t" as string]: `${l.t}ms` }}>
        <span className="cli-who">{GLYPH[l.who]}</span>
        {typed ? <span className="cli-type" style={{ ["--n" as string]: l.text.length }}>{l.text}</span> : <span>{l.text}</span>}
      </p>
    );
  });
}

export function SceneReview() {
  return (
    <Workbench className="scene-review">
      <div className="cli" aria-hidden="true">
        <div className="cli-bar"><i /><i /><i /><span>quil — ~/clients/acme-corp</span></div>
        <div className="cli-body">
          <CliLines lines={CLI} />
          <p className="cli-line cli-you cli-end" style={{ ["--t" as string]: "8900ms" }}><span className="cli-who">&gt;</span><span className="cli-caret" /></p>
        </div>
      </div>
    </Workbench>
  );
}

/* Print: picks up where Review ended. The user asks for the PDF in the same terminal, a progress bar fills,
 * then the terminal clears away and the step-1 template rises in its place, filled with Acme's details. */
const PRINT_CLI: CliLine[] = [
  { who: "ok", text: "Text approved. No PDF yet. Say print when you’re ready.", t: 0 },
  { who: "you", text: "generate the PDF", t: 700 },
  { who: "quil", text: "proposal.html → final.pdf", t: 2100 },
];

/* Sparkles that pop around the new document as it appears. x/y/size in cqw, d = delay after it appears (ms). */
const SPARKS = [
  { x: 31, y: 12, s: 3.6, d: 0, gold: true }, { x: 68, y: 31, s: 4.5, d: 120 },
  { x: 64.5, y: 9, s: 2.4, d: 240 }, { x: 30, y: 44, s: 2.8, d: 340, gold: true },
];

export function ScenePrint() {
  return (
    <Workbench className="scene-print">
      <div className="cli" aria-hidden="true">
        <div className="cli-bar"><i /><i /><i /><span>quil — ~/clients/acme-corp</span></div>
        <div className="cli-body">
          <CliLines lines={PRINT_CLI} />
          <p className="cli-line cli-sub cli-progress" style={{ ["--t" as string]: "2400ms" }}><span className="cli-bar-track"><span className="cli-bar-fill" /></span></p>
          <CliLines lines={[{ who: "ok", text: "final.pdf · 4 pages", t: 4100 }]} />
        </div>
      </div>
      <TemplateStack client />
      <div className="pr-sparks" aria-hidden="true">
        {SPARKS.map((p, k) => (
          <svg key={k} className={`pr-spark${p.gold ? " is-gold" : ""}`} viewBox="0 0 20 20"
            style={{ left: `${p.x}cqw`, top: `${p.y}cqw`, width: `${p.s}cqw`, height: `${p.s}cqw`, ["--d" as string]: `${p.d}ms` }}>
            <path d="M10 0C10.8 6.4 13.6 9.2 20 10 13.6 10.8 10.8 13.6 10 20 9.2 13.6 6.4 10.8 0 10 6.4 9.2 9.2 6.4 10 0Z" />
          </svg>
        ))}
      </div>
    </Workbench>
  );
}
