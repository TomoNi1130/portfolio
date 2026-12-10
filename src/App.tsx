import { useEffect, useState, useSyncExternalStore } from "react";
import Intro from "./intro";
import { projects } from "./projects";
import type { Project, Visual } from "./projects";

const subscribe = (callback: () => void) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};
const snapshot = () => window.location.hash;
const resolveAsset = (path?: string) =>
  path?.startsWith("/")
    ? `${import.meta.env.BASE_URL}${path.slice(1)}`
    : path;

function Photo({
  visual,
  label,
  image,
  large = false,
  fit = "contain",
  expandable = false,
  portrait = false,
  natural = false,
  flipVertical = false,
}: {
  visual: Visual;
  label: string;
  image?: string;
  large?: boolean;
  fit?: "cover" | "contain";
  expandable?: boolean;
  portrait?: boolean;
  natural?: boolean;
  flipVertical?: boolean;
}) {
  const [failedImage, setFailedImage] = useState<string>();
  const resolvedImage = resolveAsset(image);
  if (resolvedImage && resolvedImage !== failedImage) {
    const picture = (
      <img
        src={resolvedImage}
        alt={label}
        loading={large ? "eager" : "lazy"}
        style={{ objectFit: fit, objectPosition: "center" }}
        onError={() => setFailedImage(resolvedImage)}
      />
    );
    return (
      <div
        className={`photo actual-photo ${large ? "photo-large" : ""} ${portrait ? "photo-portrait" : ""} ${natural ? "photo-natural" : ""} ${flipVertical ? "photo-flipped" : ""}`}
      >
        {expandable ? (
          <a
            className="full-image-link"
            href={resolvedImage}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label}を元のサイズで開く`}
          >
            {picture}
          </a>
        ) : (
          picture
        )}
      </div>
    );
  }
  return (
    <div className={`photo photo-${visual} ${large ? "photo-large" : ""}`}>
      <span className="photo-top">
        PHOTO PLACEHOLDER <span>写真差し替え予定</span>
      </span>
      <svg
        className="photo-drawing"
        viewBox="0 0 500 300"
        fill="none"
        aria-hidden="true"
      >
        {visual === "robot" && (
          <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M110 192 250 116 391 191 250 270Z" />
            <path d="M110 192v-38l140-76 141 75v38M250 232v38M110 154l140 78 141-79M250 78v154" />
            <path d="m166 123 84-45 83 45v-56l-83-45-84 45v56Z" />
            <path d="m166 67 84 45 83-45M250 112v64" />
            <ellipse
              cx="143"
              cy="208"
              rx="14"
              ry="23"
              transform="rotate(-28 143 208)"
            />
            <ellipse
              cx="357"
              cy="209"
              rx="14"
              ry="23"
              transform="rotate(28 357 209)"
            />
            <path strokeDasharray="4 7" d="M65 259h116m138 0h116M250 5v15" />
          </g>
        )}
        {visual === "navigation" && (
          <g stroke="currentColor" strokeWidth="1.5">
            <rect x="90" y="36" width="320" height="225" rx="3" />
            <path
              strokeDasharray="4 7"
              d="M120 80h260M120 220h260M145 60v180M355 60v180"
            />
            <path d="M145 220h48c45 0 24-83 81-83h81V80" strokeWidth="3" />
            <circle cx="145" cy="220" r="9" />
            <circle cx="355" cy="80" r="9" />
            <circle cx="274" cy="137" r="28" strokeDasharray="3 5" />
          </g>
        )}
        {visual === "sensor" && (
          <g stroke="currentColor" strokeWidth="1.5">
            <path
              d="M250 228V73m0 155L120 104m130 124L380 104m-130 124L85 184m165 44 165-44"
              opacity=".4"
            />
            <path d="M105 190v-84h284v84" strokeWidth="3" />
            <circle cx="250" cy="228" r="18" />
            <circle cx="250" cy="228" r="6" />
            <path d="M174 240a80 80 0 0 1 152 0" />
            {[120, 150, 180, 210, 240, 270, 300, 330, 360, 387].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={99 + (i % 3) * 7}
                r="3"
                fill="currentColor"
                stroke="none"
              />
            ))}
          </g>
        )}
        {visual === "software" && (
          <g stroke="currentColor" strokeWidth="1.5">
            <rect x="82" y="46" width="336" height="210" rx="5" />
            <path d="M82 78h336M145 78v178M82 233h336" />
            <path d="m199 121-18 18 18 18m63-36 18 18-18 18m-30-49-17 62M180 194h90m-90 15h149M98 98h28m-28 16h20m-20 16h28" />
            <rect x="300" y="108" width="96" height="66" rx="3" />
            <path d="m313 130 8 8-8 8m17 0h16" />
          </g>
        )}
        {visual === "task" && (
          <g stroke="currentColor" strokeWidth="1.5">
            <rect x="108" y="41" width="284" height="218" rx="5" />
            <path d="M108 85h284M132 64h100" />
            {[113, 163, 213].map((y, i) => (
              <g key={y}>
                <rect x="132" y={y} width="18" height="18" rx="3" />
                <path
                  d={`M170 ${y + 3}h${i === 1 ? 144 : 110}M170 ${y + 16}h75`}
                />
                {i === 0 && <path d={`m136 ${y + 8} 4 4 7-8`} />}
              </g>
            ))}
          </g>
        )}
      </svg>
      <div className="photo-bottom">
        <span>{label}</span>
        <span className="photo-mark">＋</span>
      </div>
    </div>
  );
}
function MatchVideoLink({ project }: { project: Project }) {
  return project.matchVideo ? (
    <a
      className="match-video-link"
      href={project.matchVideo}
      target="_blank"
      rel="noreferrer"
    >
      試合動画
    </a>
  ) : null;
}
function Card({
  project,
  featured = false,
  imageSide,
}: {
  project: Project;
  featured?: boolean;
  imageSide?: "left" | "right";
}) {
  return (
    <article
      className={`project-card ${featured ? "featured" : ""} ${project.coverPortrait ? "cover-portrait" : ""} ${imageSide ? "project-row" : ""} ${imageSide === "right" ? "project-row-reverse" : ""}`}
    >
      <Photo
        visual={project.visual}
        image={project.cover}
        label={
          project.kind === "robot"
            ? "ロボット全体・競技中の写真"
            : "アプリのスクリーンショット"
        }
        large={featured}
        portrait={project.coverPortrait}
      />
      <div className="project-info">
        <div>
          <span className="project-year">
            {project.year} / {project.kind === "robot" ? "ROBOCON" : "SOFTWARE"}
          </span>
          <h3>
            <a className="project-detail-link" href={`#/projects/${project.id}`}>
              {project.title}
            </a>
          </h3>
          <p>{project.role}</p>
        </div>
        <div className="project-outcome">
          <span className="project-result">{project.result}</span>
          <MatchVideoLink project={project} />
        </div>
      </div>
    </article>
  );
}
function Home() {
  const roboticsProjects = projects.filter((p) => p.kind === "robot");
  const softwareProjects = projects.filter((p) => p.kind === "software");
  return (
    <main id="main">
      <Intro />
      <section id="robotics" className="works-section">
        <div className="section-heading">
          <h2>
            ロボコン活動<span>Robotics</span>
          </h2>
          <span className="section-note">2025–2026</span>
        </div>
        <div className="projects-list">
          {roboticsProjects.map((p, i) => (
            <Card key={p.id} project={p} featured={i === 0} imageSide={i % 2 ? "right" : "left"} />
          ))}
        </div>
      </section>
      <section id="software" className="works-section">
        <div className="section-heading">
          <h2>
            開発ツール・アプリ<span>Software</span>
          </h2>
        </div>
        <div className="projects-list">
          {softwareProjects.map((p, i) => (
            <Card key={p.id} project={p} imageSide={(i + roboticsProjects.length) % 2 ? "right" : "left"} />
          ))}
        </div>
      </section>
      <section id="about" className="about-section">
        <div>
          <span className="eyebrow">ABOUT</span>
          <h2>Nishihori Tomoki</h2>
        </div>
        <div>
          <p>
            大阪公立大学工業高等専門学校
            <br />
            知能情報コース・3年
          </p>
          <p>
            ロボットの制御と自律移動に取り組んでいます。
            <br />
            第二回ディスコロボコンに出場予定です。
          </p>
          <a
            className="text-link"
            href="https://github.com/TomoNi1130"
            target="_blank"
            rel="noreferrer"
          >
            GitHub / TomoNi1130
          </a>
        </div>
      </section>
    </main>
  );
}
function Detail({ project }: { project: Project }) {
  const alternatingDetails = project.id === "spring-2026" || project.id === "task-app";
  const cover = (
    <Photo
      visual={project.visual}
      image={project.cover}
      label={
        project.kind === "robot"
          ? "ロボット全体・競技中の写真"
          : "アプリのスクリーンショット"
      }
      large
      portrait={project.coverPortrait}
      natural={project.coverSquare}
    />
  );
  const facts = (
    <dl className="project-facts">
      <div>
        <dt>自分の担当</dt>
        <dd>{project.role}</dd>
      </div>
      <div>
        <dt>
          {project.kind === "robot" ? "チームの大会結果・取り組み" : "状態"}
        </dt>
        <dd>
          {project.result}
          <MatchVideoLink project={project} />
        </dd>
      </div>
      <div>
        <dt>技術・手法</dt>
        <dd>{project.tags.join(" / ")}</dd>
      </div>
    </dl>
  );
  return (
    <main id="main" className={`detail-page ${alternatingDetails ? "detail-alternating" : ""}`}>
      <a
        href={project.kind === "robot" ? "#robotics" : "#software"}
        className="back-link"
      >
        一覧に戻る
      </a>
      <header className="detail-heading">
        <span className="eyebrow">
          {project.year} / {project.kind === "robot" ? "ROBOCON" : "SOFTWARE"}
        </span>
        <h1>{project.title}</h1>
      </header>
      {project.coverPortrait || project.coverSquare ? (
        <div className="detail-overview-portrait">
          {cover}
          {facts}
        </div>
      ) : (
        <>
          {cover}
          {facts}
        </>
      )}
      <div className="photo-story">
        {project.stories.map((story, i) => (
          <figure
            className={`story-item ${story.wide ? "story-wide" : (i + (alternatingDetails ? 1 : 0)) % 2 ? "story-reverse" : ""}`}
            key={story.title}
          >
            {story.video ? (
              <video
                className="story-video"
                autoPlay
                controls
                loop
                muted
                playsInline
                preload="metadata"
                poster={resolveAsset(story.poster)}
                aria-label={story.label}
              >
                <source src={resolveAsset(story.video)} type="video/mp4" />
                <a href={resolveAsset(story.video)}>発射動画を開く</a>
              </video>
            ) : (
              <Photo
                visual={story.visual}
                image={story.image}
                label={story.label}
                fit={story.fit}
                expandable={Boolean(story.fit) && !story.flipVertical}
                flipVertical={story.flipVertical}
              />
            )}
            <figcaption>
              <h2>{story.title}</h2>
              <p>{story.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      {project.link && (
        <a
          className="repository-link"
          href={project.link}
          target="_blank"
          rel="noreferrer"
        >
          GitHubでプロジェクトを見る
        </a>
      )}
      <section className="related-section">
        <div className="section-heading">
          <h2>
            ほかの活動<span>More projects</span>
          </h2>
        </div>
        <div className="projects-grid">
          {projects
            .filter((p) => p.kind === project.kind && p.id !== project.id)
            .slice(0, 2)
            .map((p) => (
              <Card key={p.id} project={p} />
            ))}
        </div>
      </section>
    </main>
  );
}
function App() {
  const hash = useSyncExternalStore(subscribe, snapshot);
  const id = hash.startsWith("#/projects/") ? hash.slice(11) : null;
  const project = projects.find((p) => p.id === id);
  useEffect(() => {
    document.title = project
      ? `${project.title} | Nishihori Tomoki`
      : "Nishihori Tomoki — Robotics & Control";
    const frame = requestAnimationFrame(() => {
      const anchor =
        !id && hash && hash !== "#/"
          ? document.getElementById(hash.slice(1))
          : null;
      if (anchor) anchor.scrollIntoView();
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, id, project]);
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.setAttribute("tabindex", "-1");
          main?.focus();
        }}
      >
        本文へ移動
      </a>
      <div className="site-shell">
        <header className="site-header">
          <a
            className="wordmark"
            href="#/"
            aria-label="Nishihori Tomoki ホーム"
          >
            Nishihori Tomoki<span>Portfolio</span>
          </a>
          <nav aria-label="メインナビゲーション">
            <a href="#robotics">ロボコン</a>
            <a href="#software">開発</a>
            <a href="#about">自己紹介</a>
            <a
              className="github-nav"
              href="https://github.com/TomoNi1130"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </nav>
        </header>
        {id && !project ? (
          <main id="main" className="not-found">
            <h1>ページが見つかりません</h1>
            <a href="#/">トップページへ戻る</a>
          </main>
        ) : project ? (
          <Detail project={project} />
        ) : (
          <Home />
        )}
        <footer className="site-footer">
          <a href="#/">Nishihori Tomoki</a>
          <span>Robotics & Control</span>
          <a
            href="https://github.com/TomoNi1130"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </footer>
      </div>
    </>
  );
}
export default App;
