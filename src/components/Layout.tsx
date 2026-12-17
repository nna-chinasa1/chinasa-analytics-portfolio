import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Download, ArrowUp, Linkedin, Github } from 'lucide-react';
import { useContent } from '@/context/ContentContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Projects', to: '/projects' },
  { label: 'Workflow', to: '/workflow' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certifications', to: '/certifications' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

function cvHref(cvUrl: string) {
  return cvUrl || '#';
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();
  const { settings } = useContent();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
      setShowTop(window.scrollY > 600);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-2 py-1 text-sm font-medium transition-colors ${
      isActive ? 'text-brand-goldmetal' : 'text-brand-chocolate hover:text-brand-goldmetal'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-md px-3 py-2 text-base font-medium ${
      isActive ? 'bg-brand-cream text-brand-goldmetal' : 'text-brand-chocolate hover:bg-brand-cream'
    }`;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-brand-chocolate focus:px-4 focus:py-2 focus:text-brand-ivory"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
          scrolled ? 'border-brand-chocolate/10 bg-brand-ivory/95 shadow-sm backdrop-blur' : 'border-transparent bg-brand-ivory'
        }`}
      >
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-serif text-lg font-bold text-brand-chocolate">
            <span className="hidden sm:inline">Nna Chinasa Promise</span>
            <span className="sm:hidden">NCP</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={cvHref(settings?.cv_url ?? '')} className="btn-primary hidden !px-4 !py-2 md:inline-flex" aria-disabled={!settings?.cv_url} title={settings?.cv_url ? 'Download CV' : 'CV not yet uploaded — add it in the admin dashboard'} onClick={(e) => { if (!settings?.cv_url) e.preventDefault(); }}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
            <button
              type="button"
              className="rounded-md p-2 text-brand-chocolate hover:bg-brand-cream lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-brand-chocolate/10 bg-brand-ivory px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={mobileLinkClass} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
            <a
              href={cvHref(settings?.cv_url ?? '')}
              className="btn-primary mt-3 w-full"
              onClick={(e) => { if (!settings?.cv_url) e.preventDefault(); }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 bg-brand-chocolate text-brand-ivory">
        <div className="container-site py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-serif text-lg font-bold">Nna Chinasa Promise</p>
              <p className="mt-1 text-sm text-brand-goldpale">Data Analyst | Environmental, ESG &amp; Business Intelligence</p>
              <div className="mt-4 flex gap-3">
                {settings?.linkedin_url && (
                  <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-md p-2 text-brand-goldpale transition-colors hover:bg-brand-rich hover:text-brand-gold">
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
                {settings?.github_url && (
                  <a href={settings.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-md p-2 text-brand-goldpale transition-colors hover:bg-brand-rich hover:text-brand-gold">
                    <Github className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>

            <nav aria-label="Footer navigation">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-gold">Site</p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-brand-ivory/80 transition-colors hover:text-brand-gold">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-gold">Contact</p>
              {settings?.email ? (
                <a href={`mailto:${settings.email}`} className="text-sm text-brand-ivory/80 transition-colors hover:text-brand-gold">
                  {settings.email}
                </a>
              ) : (
                <p className="text-sm text-brand-ivory/60">Email address to be added.</p>
              )}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-brand-ivory/10 pt-6 text-xs text-brand-ivory/60 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} Nna Chinasa Promise. All rights reserved.</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-md border border-brand-ivory/20 px-3 py-2 transition-colors hover:border-brand-gold hover:text-brand-gold"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 rounded-full bg-brand-chocolate p-3 text-brand-gold shadow-card-hover transition-transform hover:scale-105"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
