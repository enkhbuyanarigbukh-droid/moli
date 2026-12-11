import { SITE_URL } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <span className="wordmark wordmark--sm">moli</span>
        <span>stay cool, stay moli</span>
        <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
          Moli вэбсайт →
        </a>
        <span className="foot__copy">© 2026 Moli · Career Compass</span>
      </div>
    </footer>
  );
}
