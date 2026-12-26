import { Brand, brandColour, Glyph, type GlyphName } from "./Glyph";
import { EFooter, EHeader, ETabbar } from "./Shell";
import { out, page, w3aPart } from "@/lib/links";
import { APPS, type AppId } from "@/lib/apps";
import { B, G, type Tech } from "@/lib/tech";
import { usedIn } from "./W3Part";
import { ToolChip } from "./ToolChip";
import { AwakeBand, PersonCard, ServiceBoard, SignalArt } from "./NightHome";
import { BoardTabs } from "./BoardTabs";
import { board } from "@/lib/server/board";
import { POSTS, postDate, postPath } from "@/lib/posts";

// The link under each board panel: Highlights shows the first app's, an app's tab its own.
function BoardFoot({ f }: { f: (typeof APPS)[number]["board"]["foot"] }) {
  return (
    <a className="e-board-foot" href={f.href}>
      {f.brand ? <Brand name={f.brand} size={14} /> : <Glyph name={f.g!} size={14} />}{f.label}<span>{f.sub}</span><Glyph name="arrow" size={14} />
    </a>
  );
}




const allShots: { img: string; g: GlyphName; tone: string; label: string; pos?: string; href: string }[] = [
  { img: "/p/dash-games.jpg", g: "console", tone: "violet", label: "Admin dashboard", href: w3aPart.console, pos: "0 0" },
  { img: "/p/fernway/consoles/board.jpg", g: "route", tone: "green", label: "Leads into GoHighLevel", href: page.fernway, pos: "100% 0" },
  { img: "/p/shop-store.jpg", g: "shop", tone: "amber", label: "In-app shop", href: w3aPart.shop, pos: "0 30%" },
  { img: "/p/alderpike/home.jpg", g: "web", tone: "red", label: "A WordPress site", href: page.alderpike, pos: "0 0" },
  { img: "/p/2-checked-summaries.jpg", g: "ai", tone: "blue", label: "AI you can check", href: page.distill },
  { img: "/p/5-game-server-fleet.jpg", g: "server", tone: "green", label: "Server fleet", href: w3aPart.servers },
];

const builds: { g: GlyphName; tone: string; title: string; sub: string; img: string; pos: string; href: string }[] = [
  { g: "web", tone: "sage", title: "Websites", sub: "Landing pages, WordPress sites, live stats, forums", img: "/p/2-website-ladder.jpg", pos: "50% 0", href: w3aPart.website },
  { g: "app", tone: "blue", title: "Web apps", sub: "Accounts, saved libraries, admin consoles", img: "/p/3-usage-and-cost.jpg", pos: "50% 62%", href: page.distill },
  { g: "desktop", tone: "red", title: "Windows desktop apps", sub: "Chat, voice, shop, auto-update, 6+ languages", img: "/p/2-app-shop.jpg", pos: "0 30%", href: w3aPart.desktop },
  { g: "ai", tone: "violet", title: "AI features", sub: "Chatbots, translation and checked summaries, with spend caps", img: "/p/1-cover-ai-catalog.jpg", pos: "50% 45%", href: w3aPart.ai },
  { g: "hook", tone: "amber", title: "Integrations", sub: "GoHighLevel, Stripe, webhooks, n8n and Make", img: "/p/fernway/consoles/routes.jpg", pos: "100% 20%", href: page.fernway },
  { g: "server", tone: "green", title: "Servers", sub: "Releases that disconnect nobody, backups that are tested", img: "/p/6-reliability.jpg", pos: "50% 40%", href: w3aPart.servers },
];

const stats: { tone: string; v: string; l: string }[] = [
  { tone: "blue", v: "80+", l: "servers in 6+ regions" },
  { tone: "amber", v: "17,000+", l: "games hosted" },
  { tone: "green", v: "0", l: "players disconnected by a release" },
];


const toolbox: { part: string; g: GlyphName; tone: string; tech: Tech[]; note: string }[] = [
  { part: "Languages", g: "code", tone: "blue", tech: [B("JavaScript","js"), B("TypeScript","ts"), B("Python","python"), B("PHP","php"), B("C","c"), B("C++","cpp"), B("Go","go"), G("SQL","grid"), G("PL/pgSQL","code"), G("JASS","code"), B("HTML","html"), B("CSS","css"), B("Bash","bash"), G("PowerShell","console")], note: "From game servers in C++ to web apps in TypeScript" },
  { part: "Web and realtime", g: "web", tone: "sage", tech: [B("Node.js","node"), B("React","react"), B("Next.js","next"), B("Socket.IO","socketio"), G("Server-Sent Events","live"), B("WebRTC","webrtc"), G("TipTap","code"), B("Laravel","laravel"), B("WordPress","wordpress"), B("Elementor","elementor")], note: "Live pages, chat and voice that update without a reload" },
  { part: "Desktop", g: "desktop", tone: "red", tech: [B("Electron","electron"), B("NSIS","nsis"), G("koffi","code"), G("capstone","code")], note: "A Windows app that installs, updates and repairs itself" },
  { part: "Data", g: "grid", tone: "blue", tech: [B("PostgreSQL","postgres"), B("MySQL","mysql"), B("MariaDB","mariadb"), B("Redis","redis"), G("BullMQ","retry"), B("Drizzle","drizzle"), G("ProxySQL","grid")], note: "A standby copy kept in sync, backups restore-tested" },
  { part: "Integrations", g: "hook", tone: "amber", tech: [G("GHL API v2","route"), G("OAuth 2.0","shield"), B("OpenAPI","openapi"), B("n8n","n8n"), B("Make","make"), B("Google Sheets","sheets")], note: "CRMs and automation tools connected both ways, every webhook signed" },
  { part: "AI", g: "ai", tone: "violet", tech: [B("Claude API","claude")], note: "Translation and checked summaries, with spend caps" },
  { part: "Servers and delivery", g: "server", tone: "green", tech: [B("Linux","linux"), B("Docker","docker"), B("Nginx","nginx"), B("Cloudflare","cloudflare"), B("WireGuard","wireguard"), B("PM2","pm2"), G("coturn","server"), B("Git","git")], note: "Releases that disconnect nobody, across 3+ providers" },
  { part: "Security", g: "shield", tone: "green", tech: [G("Ed25519 signing","shield"), G("Row-level security","shield"), G("2FA","shield")], note: "Signed updates, access by row and role, 2FA on every console action" },
  { part: "Payments", g: "shop", tone: "amber", tech: [B("PayPal","paypal"), B("Stripe","stripe"), G("Crypto","shop"), G("Tebex","shop"), G("Local sellers","region")], note: "Wallets, receipts and refunds in 6+ countries" },
];
const toolCount = new Set(toolbox.flatMap((r) => r.tech.map((t) => t.name))).size;

/** tab: "all" (Highlights) or an app's tab (lib/apps.ts). */
export async function HomeE({ tab = "all" }: { tab?: string }) {
  const releases = await board();
  // W3Arena's newest release, as the board read it: the footer of the Highlights and W3Arena panels.
  const w = releases.w3arena;
  const w3aFoot = { g: "release" as GlyphName, label: `Release W3Arena ${w.latest}`, sub: `${w.latestDate ? new Date(`${w.latestDate}T00:00:00Z`).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : ""}${w.latestChanges ? ` · ${w.latestChanges} changes` : ""}`, href: w.latestUrl ?? out.w3aChangelog };
  const footFor = (a: (typeof APPS)[number]) => (a.id === "w3arena" ? w3aFoot : a.board.foot);
  return (
    <div className="page" data-v="e">
      <EHeader on="apps" />

      <section className="n-stage">
        <SignalArt />
        <div className="n-stage-l">
          <PersonCard />
          <h1>I build live products <span>and keep them running.</span></h1>
          <p className="e-line">Websites, web apps, Windows desktop apps, AI features and the servers behind them, from a quick bug fix to a full platform.</p>
          <form className="e-ask" action={page.ask} method="get">
            <span className="n-prompt" aria-hidden="true">›</span>
            <input name="q" maxLength={500} required placeholder="Have you built a payment system?" aria-label="Ask about my work" />
            <button type="submit" className="e-btn e-askb"><Glyph name="ask" size={15} />Ask</button>
          </form>
          <div className="n-stats">
            {stats.map((s) => (
              <div key={s.l} className={`n-stat t-${s.tone}`}><b>{s.v}</b><small>{s.l}</small></div>
            ))}
          </div>
        </div>
        <div className="n-stage-r"><ServiceBoard releases={releases} /></div>
      </section>
      <AwakeBand />
      {/* The newest post, one line under the clock: the writing section's door from the home page. */}
      <a className="e-latest" href={postPath(POSTS[0])}>
        <span className="e-k"><Glyph name="how" size={13} />Writing</span>
        <b>{POSTS[0].title}</b>
        <time dateTime={POSTS[0].published}>{postDate(POSTS[0])}</time>
        <Glyph name="arrow" size={14} />
      </a>

      <section className="n-apps">
        <div className="e-k"><Glyph name="screen" size={13} />The apps, screen by screen</div>
        <div className="e-board">
          <div className="e-tabs" role="tablist">
            <a className={`e-tab t-sage${tab === "all" ? " on" : ""}`} href={page.home} data-tab="all" role="tab" aria-selected={tab === "all"} aria-label="Highlights"><Glyph name="ai" size={15} /><span className="e-tab-l">Highlights</span></a>
            {APPS.map((a) => (
              <a key={a.id} className={`e-tab t-${a.tone}${tab === a.tab ? " on" : ""}`} href={`/?tab=${a.tab}`} data-tab={a.tab} role="tab" aria-selected={tab === a.tab} aria-label={a.name}>
                <img src={a.mark} alt="" className={a.markClass} />
                {"dom" in a.tabNote ? <span className="e-tab-n e-tab-l">{a.name}<span className="e-dom">{a.tabNote.dom}</span></span> : <span className="e-tab-l">{a.name}<span className="e-tab-k">{a.tabNote.kind}</span></span>}
              </a>
            ))}
          </div>
          {/* Every tab's panel is on the page; BoardTabs shows the picked one without loading the page again. */}
          <div className={`e-panel${tab === "all" ? " on" : ""}`} data-panel="all">
            <div className="e-mosaic">
              {allShots.map((m) => (
                <a key={m.label} className={`e-shot t-${m.tone}`} href={m.href}>
                  <img src={m.img} alt="" loading="lazy" style={m.pos ? { objectPosition: m.pos } : undefined} />
                  <span className="e-cap"><span className="e-tile"><Glyph name={m.g} size={14} /></span>{m.label}</span>
                </a>
              ))}
            </div>
            <BoardFoot f={footFor(APPS[0])} />
          </div>
          {APPS.map((a) => (
            <div key={a.id} className={`e-panel${tab === a.tab ? " on" : ""}`} data-panel={a.tab}>
              <div className="e-board-body">
                <div className="e-win">
                  <div className="e-win-bar"><span className="dot" />{a.host}<Glyph name={a.desktop ? "desktop" : "live"} size={13} /></div>
                  <img src={a.board.shot} alt="" loading="lazy" />
                </div>
                <div className="e-parts">
                  {a.board.parts.map((p) => (
                    <a key={p.title} className={`e-part t-${p.tone}`} href={p.href}>
                      <span className="e-tile"><Glyph name={p.g} size={16} /></span>
                      <span><b>{p.title}</b><small>{p.sub}</small></span>
                    </a>
                  ))}
                </div>
              </div>
              <BoardFoot f={footFor(a)} />
            </div>
          ))}
          <BoardTabs />
        </div>
      </section>

      <ETabbar on="apps" />

      <section className="w-stack e-tools">
        <div className="e-how-head"><span className="e-k"><Glyph name="code" size={13} />What I work with<em className="e-count">{toolCount}+</em></span></div>
        <ul className="w-rows">
          {toolbox.map((r) => (
            <li key={r.part} className={`t-${r.tone}`}>
              <span className="w-part"><span className="e-tile"><Glyph name={r.g} size={16} /></span><b>{r.part}</b></span>
              <span className="w-techs">
                {r.tech.map((t) => <ToolChip key={t.name} t={t} places={usedIn(t.name)} />)}
              </span>
              <small>{r.note}</small>
            </li>
          ))}
        </ul>
      </section>

      <section className="e-builds">
        <div className="e-k"><Glyph name="services" size={13} />What I build</div>
        <div className="e-row">
          {builds.map((b) => (
            <a key={b.title} className={`e-b t-${b.tone}`} href={b.href}>
              <span className="e-thumb"><img src={b.img} alt="" style={{ objectPosition: b.pos }} /></span>
              <span className="e-b-txt">
                <span className="e-tile"><Glyph name={b.g} size={17} /></span>
                <span><b>{b.title}</b><small>{b.sub}</small></span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="e-how">
        <div className="e-how-head">
          <span className="e-k"><Glyph name="how" size={13} />How I work</span>
          <a className="e-btn e-ghost" href={page.how}><Glyph name="how" size={15} />How I work<Glyph name="arrow" size={14} /></a>
        </div>
        <div className="e-how-row">
          <div className="e-how-i t-amber"><span className="e-tile"><Glyph name="search" size={17} /></span><div><p>I find the root cause before I change anything.</p><span className="e-pc"><a className="pc-release" href={out.w3aChangelog}><Glyph name="release" size={12} />Hourly 13 s freeze removed</a></span></div></div>
          <div className="e-how-i t-green"><span className="e-tile"><Glyph name="server" size={17} /></span><div><p>Updates ship without stopping your users.</p><span className="e-pc"><a className="pc-release" href={w3aPart.servers}><Glyph name="release" size={12} />80+ servers, 0 games cut</a></span></div></div>
          <div className="e-how-i t-violet"><span className="e-tile"><Glyph name="shield" size={17} /></span><div><p>A standby server stays in sync and can take over at any time.</p><span className="e-pc"><a className="pc-live" href={w3aPart.standby}><Glyph name="live" size={12} />Took over with zero data lost</a></span></div></div>
          <div className="e-how-i t-blue"><span className="e-tile"><Glyph name="live" size={17} /></span><div><p>You can check my work before you hire me.</p><span className="e-pc"><a className="pc-live" href={page.w3arena}><Glyph name="live" size={12} />Live apps</a><a className="pc-code" href={out.github}><Glyph name="code" size={12} />Code</a><a className="pc-demo" href={out.distillDemo}><Glyph name="demo" size={12} />Admin demo</a><a className="pc-demo" href={out.fernwayBreak}><Glyph name="demo" size={12} />Break it</a></span></div></div>
        </div>
      </section>

      <EFooter />
    </div>
  );
}
