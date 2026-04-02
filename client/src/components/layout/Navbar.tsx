import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { Zap, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, signOut } = useAuthStore();
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/50 border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center group-hover:shadow-[0_0_15px_hsl(var(--primary))] transition-shadow">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            RoleRadar
          </span>
        </Link>

        {user ? (
          <nav className="flex items-center gap-6">
            <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">
              Dashboard
            </Link>
            <Link to="/analyze" className="text-sm font-medium hover:text-primary transition-colors">
              New Scan
            </Link>
            <div className="flex items-center gap-4 pl-6 border-l border-white/10">
              <span className="text-sm text-foreground/80">{user.displayName || user.email}</span>
              <button 
                onClick={signOut}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-muted-foreground hover:text-white"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </nav>
        ) : (
          !isAuthPage && (
            <div className="flex items-center gap-4">
              <Link to="/auth" className="text-sm font-medium hover:text-primary transition-colors">
                Log In
              </Link>
              <Link 
                to="/auth?mode=signup" 
                className="text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full transition-all box-glow"
              >
                Launch Career
              </Link>
            </div>
          )
        )}
      </div>
    </header>
  );
}
