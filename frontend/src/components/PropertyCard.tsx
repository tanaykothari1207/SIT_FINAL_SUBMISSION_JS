import { useState, useEffect } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Bed, Bath, Maximize2, Heart, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { isPropertyFavorited, toggleFavorite } from '@/lib/favorites';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  location: string;
  propertyType: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  imageUrl?: string;
}

export const PropertyCard = ({
  id,
  title,
  price,
  location,
  propertyType,
  bedrooms,
  bathrooms,
  area,
  imageUrl,
}: PropertyCardProps) => {
  const { user } = useAuth();
  const [isFavorited, setIsFavorited] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const checkFavorite = async () => {
      if (user) {
        const favorited = await isPropertyFavorited(user, id);
        setIsFavorited(favorited);
      }
    };
    checkFavorite();
  }, [user, id]);

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast({
        title: 'Sign in required',
        description: 'Please sign in to save favorites',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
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
    setLoading(false);
  };

  return (
    <Link to={`/property/${id}`} className="group">
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border border-gray-200 bg-white">
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          {imageUrl && !imageError ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-pulse">
                    <Maximize2 className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                  </div>
                </div>
              )}
              <img
                src={imageUrl}
                alt={title}
                className={cn(
                  "h-full w-full object-cover transition-all duration-500 group-hover:scale-110",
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
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Maximize2 className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <span className="text-sm text-gray-500">Image Unavailable</span>
              </div>
            </div>
          )}
          <Badge className="absolute right-3 top-3 bg-gradient-to-r from-blue-600 to-blue-700 shadow-md">
            {propertyType}
          </Badge>
          {user && (
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "absolute right-3 top-14 h-9 w-9 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-md transition-all",
                isFavorited && "text-red-500 bg-white"
              )}
              onClick={handleFavoriteClick}
              disabled={loading}
            >
              <Heart className={cn("h-5 w-5", isFavorited && "fill-current")} />
            </Button>
          )}
        </div>
        
        <CardContent className="p-4 md:p-5">
          <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">{title}</h3>
          <p className="mb-3 flex items-center gap-1 text-sm text-gray-600">
            <MapPin className="h-4 w-4 text-blue-600 flex-shrink-0" />
            <span className="truncate">{location}</span>
          </p>
          
          <div className="flex gap-3 text-sm text-gray-600">
            {bedrooms && (
              <span className="flex items-center gap-1 font-medium">
                <Bed className="h-4 w-4 text-gray-400" />
                {bedrooms}
              </span>
            )}
            {bathrooms && (
              <span className="flex items-center gap-1 font-medium">
                <Bath className="h-4 w-4 text-gray-400" />
                {bathrooms}
              </span>
            )}
            {area && (
              <span className="flex items-center gap-1 font-medium">
                <Maximize2 className="h-4 w-4 text-gray-400" />
                {area}ft²
              </span>
            )}
          </div>
        </CardContent>
        
        <CardFooter className="border-t bg-gray-50 p-4 md:p-5 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-600">Monthly Rent</p>
            <p className="text-2xl font-bold text-blue-600">
              ₹{price.toLocaleString('en-IN')}
            </p>
          </div>
          <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
        </CardFooter>
      </Card>
    </Link>
  );
};