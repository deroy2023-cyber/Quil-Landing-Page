/**
 * Hero walkthrough video. Until `src` is set, it renders a placeholder frame.
 * To go live: put the file in /public (e.g. /quil-walkthrough.mp4) and pass src (and optionally poster).
 */
export default function HeroVideo({ src, poster, className = "", style }: { src?: string; poster?: string; className?: string; style?: React.CSSProperties }) {
  if (src) {
    return (
      <figure className={`hero-video ${className}`.trim()} style={style}>
        <video src={src} poster={poster} controls playsInline preload="metadata" aria-label="Walkthrough: using Quil from a client call to a finished PDF" />
      </figure>
    );
  }
  return (
    <figure className={`hero-video is-placeholder ${className}`.trim()} style={style} aria-label="Walkthrough video placeholder">
      <span className="hero-video-play" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
      </span>
      <figcaption>Walkthrough video</figcaption>
    </figure>
  );
}
