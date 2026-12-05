import Image from "next/image";
import BrandWave from "./components/BrandWave";
import Motion from "./components/Motion";
import StepTabs from "./components/StepTabs";
import HeroVideo from "./components/HeroVideo";
import { SceneDesign, SceneCall, SceneReview, ScenePrint } from "./components/StepScenes";
import CopyCommand from "./components/CopyCommand";

const repo = "https://github.com/priyanshu-programs/Quil";
const setup = `${repo}#run-it-locally`;
const clone = `git clone ${repo}.git`;


const questions = [
  ["Is Quil a hosted app?", "No. Quil is a folder-based workspace you run locally with an AI coding agent. It has no Quil account, server or database."],
  ["Can I use my own designs?", "Yes, that is the point. Bring a document you already send clients. Its design is rebuilt once as an HTML print template, and Quil fills approved text into it for every PDF after that."],
  ["Do I set up the template for every client?", "No. You set up each design once. Every client and every job after that reuses it, so your documents stay consistent."],
  ["Does approval create a PDF?", "No. Approving the text and generating the PDF are separate steps. You decide when to print."],
  ["What do I need to run it?", "Python 3.10 or newer, an AI coding agent, and Edge or Chrome for PDF printing. The repository includes setup instructions."],
];

function GithubIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.88.31-1.6.83-2.16-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.16 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" /></svg>;
}

function PrimaryButton({ children = "View Quil on GitHub" }: { children?: string }) {
  return <a className="btn" href={repo} target="_blank" rel="noopener noreferrer"><span>{children}</span><span className="btn-icon"><GithubIcon /></span></a>;
}




export default function Home() {
  return <>
    <Motion />
    <a className="skip-link" href="#main">Skip to content</a>

    <header className="nav" id="top">
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label="Quil, back to top"><Image src="/quil-logo.png" width={26} height={26} alt="" priority /><span>Quil</span></a>
        <nav aria-label="Main navigation" className="nav-links">
          <a href="#how-it-works">How it works</a><a href="#features">What it does</a><a href="#faq">Questions</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-quiet" href={setup} target="_blank" rel="noopener noreferrer">Setup guide</a>
          <a className="nav-cta" href={repo} target="_blank" rel="noopener noreferrer">View on GitHub</a>
        </div>
      </div>
    </header>

    <main id="main">
      {/* HERO */}
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title" className="load" style={{ ["--d" as string]: "60ms" }}><span>Close the deal.</span> <span>Skip the formatting.</span></h1>
          <p className="hero-sub load" style={{ ["--d" as string]: "160ms" }}>Quil turns a client call into a finished document in your own branding, ready to send once you approve it.</p>
          <div className="hero-actions load" style={{ ["--d" as string]: "240ms" }}><PrimaryButton /><a className="link-quiet" href="#how-it-works">See how it works</a></div>
          <CopyCommand command={clone} className="load" style={{ ["--d" as string]: "320ms" }} />
        </div>

        <div className="hero-media">
          <HeroVideo className="load" style={{ ["--d" as string]: "380ms" }} />
        </div>

        <ul className="facts load" style={{ ["--d" as string]: "520ms" }} aria-label="At a glance">
          <li>Your design, every time</li><li>Repeat details filled in</li><li>Approved before PDF</li>
        </ul>
      </section>

      {/* STATEMENT */}
      <section className="statement shell" aria-labelledby="statement-title">
        <h2 id="statement-title" data-reveal style={{ ["--d" as string]: "80ms" }}>Stop matching your last document by eye.</h2>
        <p data-reveal style={{ ["--d" as string]: "160ms" }}>Copying an old file and tidying it up is how fonts and spacing drift. Quil fills your fixed template, so what goes out always matches your design.</p>
      </section>

      {/* HOW IT WORKS */}
      <section className="section shell" id="how-it-works" aria-labelledby="how-title">
        <div data-reveal>
          <StepTabs
            visual={<BrandWave variant="stage" />}
            intro={<div className="how-intro">
              <h2 id="how-title" className="duo">Plug in. Paste the call. Print.</h2>
              <p>You plug in your design once. The rest happens for each new client, and nothing goes out until you approve it.</p>
              <a className="btn btn-ghost" href={setup} target="_blank" rel="noopener noreferrer"><span>Read the setup guide</span></a>
            </div>}
            steps={[
              { title: "Your design", body: "Plug in a proposal, contract or invoice you already send. Quil keeps it as your template.", art: <SceneDesign />, ms: 7400 },
              { title: "Paste the call", body: "Drop in the transcript. Quil pulls out the client's details: names, dates, scope and price.", art: <SceneCall />, ms: 10000 },
              { title: "Review", body: "Quil asks about anything it isn't sure of. You answer, change what you like, and approve the text.", art: <SceneReview />, ms: 9600 },
              { title: "Print", body: "Ask for the PDF. It comes out in your design, with the new client's details in place.", art: <ScenePrint />, ms: 10400 },
            ]}
          />
        </div>
      </section>

      {/* WHAT IT DOES — spec table */}
      <section className="section shell" id="features" aria-labelledby="features-title">
        <h2 id="features-title" className="duo" data-reveal>The repeated parts, handled.</h2>
        <div className="specs">
          <div className="spec-art" data-reveal>
            <BrandWave variant="letterhead" />
            <svg className="spec-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M10 6h20l8 8v28H10z M30 6v8h8 M16 22h16 M16 28h16 M16 34h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          </div>
          {[
            { head: "Documents", rows: [["Types", "Proposals, contracts, invoices"], ["Jobs", "Projects, add-ons, retainers"], ["Memory", "Each job’s next step, between sessions"]] },
            { head: "Reused every time", rows: [["Design", "Your own, set up once as a print template"], ["Facts", "Client facts and deal terms, kept in their own files"], ["Drafts", "Markdown, in your wording"]] },
            { head: "Requirements", rows: [["Runtime", "Python 3.10 or newer"], ["Agent", "An AI coding agent"], ["PDF", "Edge or Chrome"]] },
          ].map((col, c) => (
            <div className="spec-col" key={col.head} data-reveal style={{ ["--d" as string]: `${80 + c * 90}ms` }}>
              <p className="spec-head">{col.head}</p>
              <dl>{col.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          ))}
          <p className="spec-more" data-reveal><span>Dive deeper</span><a href={setup} target="_blank" rel="noopener noreferrer">Read the setup guide</a></p>
        </div>
      </section>

      {/* LOCAL BY DESIGN */}
      <section className="section shell" aria-labelledby="local-title">
        <h2 id="local-title" className="duo" data-reveal>Your files, on your machine.</h2>
        <div className="local-grid">
          <div className="local-art" data-reveal>
            <BrandWave variant="sage" />
            <svg className="spec-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 14h14l4 4h18v22H6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><circle cx="24" cy="29" r="1.6" fill="currentColor" /></svg>
          </div>
          <div className="local-rows">
            {[
              ["No account, no server.", "Quil is a folder-based workspace you run locally with an AI coding agent. It has no Quil account, server or database."],
              ["Facts in plain files.", "Client facts, deal terms and templates stay in their own files, next to the jobs that use them."],
              ["Nothing prints without you.", "PDFs require approved text, and generating one is a separate request. You decide when to print."],
            ].map(([k, v], i) => (
              <div className="local-row" key={k} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}><h3>{k}</h3><p>{v}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section shell" id="faq" aria-labelledby="faq-title">
        <div className="faq-grid">
          <h2 id="faq-title" className="duo" data-reveal>A few practical ones.</h2>
          <div className="faq-list" data-reveal style={{ ["--d" as string]: "100ms" }}>
            {questions.map(([q, a]) => <details key={q}><summary>{q}<span className="faq-mark" aria-hidden="true" /></summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="closing shell" aria-labelledby="closing-title">
        <div className="closing-panel" data-reveal>
          <BrandWave variant="ink" />
          <div className="closing-copy">
            <h2 id="closing-title" className="duo duo-center">Plug in your template. Then take the call.</h2>
            <p>Follow the setup guide, add your design once, and every document after that comes out in your style.</p>
            <div className="hero-actions center"><PrimaryButton /><a className="link-quiet" href={setup} target="_blank" rel="noopener noreferrer">Setup guide</a></div>
            <CopyCommand command={clone} className="center" />
          </div>
        </div>
      </section>
    </main>

    <footer className="footer shell">
      <div className="footer-top">
        <div className="footer-brand"><Image src="/quil-logo.png" width={30} height={30} alt="" /><span>Quil</span><p>Client documents in your own design, every time.</p></div>
        <nav aria-label="Footer: on this page"><p>On this page</p><a href="#how-it-works">How it works</a><a href="#features">What it does</a><a href="#faq">Questions</a></nav>
        <nav aria-label="Footer: repository"><p>Repository</p><a href={repo} target="_blank" rel="noopener noreferrer">GitHub repository</a><a href={setup} target="_blank" rel="noopener noreferrer">Setup guide</a><a href={`${repo}/issues`} target="_blank" rel="noopener noreferrer">Contact via GitHub Issues</a></nav>
      </div>
      <div className="footer-bottom"><span>Quil · Local workspace</span><a href="#top">Back to top ↑</a></div>
    </footer>
  </>;
}
