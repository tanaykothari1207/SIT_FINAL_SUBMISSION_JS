import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Bed, Bath, Maximize2, ArrowLeft, Heart } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { isPropertyFavorited, toggleFavorite } from '@/lib/favorites';
import { cn } from '@/lib/utils';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProperty();
    }
  }, [id]);

  useEffect(() => {
    const checkFavorite = async () => {
      if (user && id) {
        const favorited = await isPropertyFavorited(user, id);
        setIsFavorited(favorited);
      }
    };
    checkFavorite();
  }, [user, id]);

  const fetchProperty = async () => {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setProperty(data);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to load property details',
        variant: 'destructive'
      });
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!property) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6 gap-2"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Section */}
          <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-gray-100 to-gray-200">
            {property.image_url && !imageError ? (
              <>
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="animate-pulse">
                      <Maximize2 className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    </div>
                  </div>
                )}
                <img
                  src={property.image_url}
                  alt={property.title}
                  className={cn(
                    "h-full w-full object-cover transition-opacity duration-300",
                    !imageLoaded && "opacity-0"
                  )}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => {
                    setImageError(true);
                    setImageLoaded(true);
                  }}
                />
              </>
            ) : (
              <div className="flex h-96 items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Maximize2 className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Image Unavailable</p>
                </div>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Badge>{property.property_type}</Badge>
              </div>
              <h1 className="mb-3 text-4xl font-bold">{property.title}</h1>
              <p className="flex items-center gap-2 text-lg text-muted-foreground">
                <MapPin className="h-5 w-5" />
                {property.location}
              </p>
            </div>

            <div className="border-y py-4">
              <div className="flex gap-6">
                {property.bedrooms && (
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-primary" />
                    <span className="text-lg">{property.bedrooms} Bedrooms</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-primary" />
                    <span className="text-lg">{property.bathrooms} Bathrooms</span>
                  </div>
                )}
                {property.area && (
                  <div className="flex items-center gap-2">
                    <Maximize2 className="h-5 w-5 text-primary" />
                    <span className="text-lg">{property.area} sqft</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-semibold">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </div>

            <div className="rounded-lg border bg-card p-6">
              <div className="mb-4">
                <p className="text-sm text-muted-foreground">Monthly Rent</p>
                <p className="text-4xl font-bold text-primary">
                  ₹{parseFloat(property.price).toLocaleString('en-IN')}
                  <span className="text-lg font-normal text-muted-foreground">/mo</span>
                </p>
              </div>
              {user && (
                <Button
                  variant={isFavorited ? "default" : "outline"}
                  className={cn(
                    "mb-3 w-full",
                    isFavorited && "bg-red-500 hover:bg-red-600"
                  )}
                  size="lg"
                  onClick={async () => {
                    if (!user || !id) return;
                    setFavoriteLoading(true);
                    const { error } = await toggleFavorite(user, id, isFavorited);
                    
                    if (error) {
                      toast({
                        title: 'Error',
                        description: error.message || 'Failed to update favorite',
                        variant: 'destructive',
                      });
                    } else {
                      setIsFavorited(!isFavorited);
                      toast({
                        title: isFavorited ? 'Removed from favorites' : 'Added to favorites',
                        description: isFavorited 
                          ? 'Property removed from your favorites' 
                          : 'Property added to your favorites',
                      });
                    }
                    setFavoriteLoading(false);
                  }}
                  disabled={favoriteLoading}
                >
                  <Heart className={cn("mr-2 h-5 w-5", isFavorited && "fill-current")} />
                  {isFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
                </Button>
              )}
              <Button className="w-full" size="lg">
                Contact Owner
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;