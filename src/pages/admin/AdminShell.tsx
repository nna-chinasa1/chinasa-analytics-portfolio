import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowLeft, LayoutDashboard, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const ADMIN_NAV = [
  { label: 'Site & Photos', to: '/admin/settings' },
  { label: 'Projects', to: '/admin/projects' },
  { label: 'Categories', to: '/admin/categories' },
  { label: 'Gallery', to: '/admin/gallery' },
  { label: 'Experience', to: '/admin/experience' },
  { label: 'Certifications', to: '/admin/certifications' },
  { label: 'Insights', to: '/admin/insights' },
  { label: 'Messages', to: '/admin/messages' },
];

const adminLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-brand-chocolate text-brand-ivory' : 'text-brand-chocolate hover:bg-brand-cream'
  }`;

export function AdminShell({ children }: { children: ReactNode }) {
  const { isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const signOut = useAuth().signOut;

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-brand-rich">Checking access…</p>
      </div>
    );
  }

  if (!isAdmin) {
    return <NavigateToSignIn />;
  }

  return (
    <div className="py-10 lg:py-14">
      <div className="container-site">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-goldmetal">Admin Dashboard</p>
            <h1 className="mt-1 font-serif text-2xl font-bold text-brand-chocolate">Content Management</h1>
          </div>
          <div className="flex gap-2">
            <Link to="/" className="btn-outline !px-4 !py-2 text-sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              View site
            </Link>
            <button type="button" onClick={() => signOut().then(() => navigate('/'))} className="btn-outline !px-4 !py-2 text-sm">
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <nav aria-label="Admin sections" className="lg:sticky lg:top-24 lg:self-start">
            <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {ADMIN_NAV.map((item) => (
                <li key={item.to} className="shrink-0">
                  <NavLink to={item.to} className={adminLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function NavigateToSignIn() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-md px-4">
        <AdminSignInNotice />
      </div>
    </div>
  );
}

function AdminSignInNotice() {
  return <SignInCard />;
}

function SignInCard() {
  return (
    <div className="card p-8 text-center">
      <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-brand-goldmetal" aria-hidden="true" />
      <h2 className="font-serif text-xl font-semibold text-brand-chocolate">Admin access required</h2>
      <p className="mt-2 text-sm text-brand-rich">
        Sign in with the administrator account to manage site content.
      </p>
      <Link to="/admin/signin" className="btn-primary mt-6 inline-flex">Go to sign in</Link>
    </div>
  );
}

export function AdminSignIn() {
  const { signIn, signUp, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const redirectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!loading && isAdmin) {
      redirectTimer.current = setTimeout(() => navigate('/admin/settings'), 800);
    }
    return () => {
      if (redirectTimer.current) clearTimeout(redirectTimer.current);
    };
  }, [isAdmin, loading, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const result = mode === 'signin' ? await signIn(email, password) : await signUp(email, password);
    setBusy(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (mode === 'signup') {
      setError(null);
      setMode('signin');
      setError('Account created. If email confirmation is disabled, you can sign in now. Note: new accounts do not have admin access until promoted.');
    }
  }

  const inputClass =
    'w-full rounded-md border border-brand-chocolate/20 bg-white px-4 py-2.5 text-sm text-brand-chocolate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-goldmetal';

  return (
    <div className="py-16">
      <div className="mx-auto max-w-md px-4">
        <div className="card p-8">
          <div className="mb-6 text-center">
            <LayoutDashboard className="mx-auto mb-3 h-9 w-9 text-brand-goldmetal" aria-hidden="true" />
            <h1 className="font-serif text-2xl font-bold text-brand-chocolate">Admin Sign In</h1>
            <p className="mt-1 text-sm text-brand-rich">Secure access to the content dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate={false}>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium text-brand-chocolate">Email</label>
            <input id="admin-email" type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            <label htmlFor="admin-password" className="mb-1.5 mt-4 block text-sm font-medium text-brand-chocolate">Password</label>
            <input id="admin-password" type="password" className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} minLength={8} required />
            {error && (
              <p className="mt-3 rounded-md border border-red-600/30 bg-red-50 p-3 text-xs leading-relaxed text-red-800" role="alert">{error}</p>
            )}
            <button type="submit" className="btn-primary mt-6 w-full" disabled={busy}>
              {busy ? 'Please wait…' : mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(null); }}
            className="mt-4 w-full text-center text-sm text-brand-goldmetal hover:underline"
          >
            {mode === 'signin' ? 'Need an account? Create one' : 'Already have an account? Sign in'}
          </button>

          <p className="mt-6 border-t border-brand-chocolate/10 pt-4 text-xs leading-relaxed text-brand-rich/70">
            First-time setup: create an account, then promote it to admin with a one-off database update
            (<code>update profiles set is_admin = true where id = (select id from auth.users where email = 'your-email');</code>).
            Admin status cannot be self-assigned.
          </p>
        </div>
      </div>
    </div>
  );
}
