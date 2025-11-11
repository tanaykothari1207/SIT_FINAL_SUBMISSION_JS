import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { getUserFavoriteIds } from '@/lib/favorites';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { PropertyCard as Card } from '@/components/PropertyCard';

const MyFavorites = () => {
  const { user } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetchFavorites();
  }, [user]);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const ids = await getUserFavoriteIds(user);
      setFavoriteIds(ids);
      if (ids.length === 0) {
        setProperties([]);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .in('id', ids)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProperties(data || []);
    } catch (err) {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">My Favorites</h1>

        {loading ? (
          <div className="py-12 text-center">Loading...</div>
        ) : properties.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">You have no favorites yet.</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {properties.map((p) => (
              <Card
                key={p.id}
                id={p.id}
                title={p.title}
                price={parseFloat(p.price)}
                location={p.location}
                propertyType={p.property_type}
                bedrooms={p.bedrooms}
                bathrooms={p.bathrooms}
                area={p.area}
                imageUrl={p.image_url}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyFavorites;
