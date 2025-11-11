import { ReactNode, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

export const AdminProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    if (!user) return setIsAdmin(false);

    const check = async () => {
      try {
        // Calls the DB function has_role(_role, _user_id) -> boolean
        const { data, error } = await supabase.rpc('has_role', { _role: 'admin', _user_id: user.id });
        if (error) throw error;
        setIsAdmin(Boolean(data));
      } catch (err: any) {
        toast({ title: 'Error', description: 'Failed to verify admin role', variant: 'destructive' });
        setIsAdmin(false);
      }
    };

    check();
  }, [user]);

  if (loading || isAdmin === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Checking permissions...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return <>{children}</>;
};
