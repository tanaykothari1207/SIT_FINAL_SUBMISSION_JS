import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Building2, PlusCircle, LogOut, User, Shield, Heart, Menu, X, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import { isAdmin } from '@/lib/admin';

export const Navbar = () => {
  const { user, signOut } = useAuth();
  const [userIsAdmin, setUserIsAdmin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      if (user) {
        const adminStatus = await isAdmin(user);
        setUserIsAdmin(adminStatus);
      } else {
        setUserIsAdmin(false);
      }
    };
    checkAdmin();
  }, [user]);

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg md:text-xl tracking-tight group">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md group-hover:shadow-lg transition-shadow">
              <Building2 className="h-5 w-5" />
            </div>
            <span className="hidden sm:inline text-gray-900">GharDekho</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {user ? (
              <>
                <Link to="/add-property">
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-blue-50">
                    <PlusCircle className="h-4 w-4" />
                    <span className="text-gray-700">List Property</span>
                  </Button>
                </Link>
                <Link to="/favorites">
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-blue-50">
                    <Heart className="h-4 w-4" />
                    <span className="text-gray-700">Favorites</span>
                  </Button>
                </Link>
                <Link to="/my-properties">
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-blue-50">
                    <User className="h-4 w-4" />
                    <span className="text-gray-700">My Properties</span>
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-blue-50">
                    <Settings className="h-4 w-4" />
                    <span className="text-gray-700">Profile</span>
                  </Button>
                </Link>
                {userIsAdmin && (
                  <Link to="/admin">
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-blue-50">
                      <Shield className="h-4 w-4" />
                      <span className="text-gray-700">Admin</span>
                    </Button>
                  </Link>
                )}
              </>
            ) : null}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-2 md:gap-3">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-1 border-l pl-2 md:pl-3">
                  <Button variant="ghost" size="sm" onClick={signOut} className="gap-2 text-gray-600 hover:text-gray-900">
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="outline" size="sm" className="text-gray-700 border-gray-300">Sign In</Button>
                </Link>
                <Link to="/auth?mode=signup">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white font-medium">Get Started</Button>
                </Link>
              </>
            )}

            {/* Mobile menu button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && user && (
          <div className="lg:hidden border-t mt-3 pt-3 pb-2 space-y-1">
            <Link to="/add-property" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                <PlusCircle className="h-4 w-4" />
                List Property
              </Button>
            </Link>
            <Link to="/favorites" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                <Heart className="h-4 w-4" />
                Favorites
              </Button>
            </Link>
            <Link to="/my-properties" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                <User className="h-4 w-4" />
                My Properties
              </Button>
            </Link>
            <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                <Settings className="h-4 w-4" />
                Profile
              </Button>
            </Link>
            {userIsAdmin && (
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                  <Shield className="h-4 w-4" />
                  Admin
                </Button>
              </Link>
            )}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => {
                signOut();
                setMobileMenuOpen(false);
              }} 
              className="w-full justify-start gap-2 text-red-600 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};