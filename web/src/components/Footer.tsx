import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <img src="/image.png" alt="Thanal MEC logo" />
        <span>
          To Humans,
          <br />
          <em>A Noble Acme Life.</em>
        </span>
      </div>
      <p>© {new Date().getFullYear()} Thanal MEC. Built with care.</p>
      <a href="#top">
        Back to top <ArrowUpRight size={14} />
      </a>
    </footer>
  );
}
