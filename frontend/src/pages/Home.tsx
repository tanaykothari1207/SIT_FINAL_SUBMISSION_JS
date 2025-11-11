import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { PropertyCard } from '@/components/PropertyCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MapPin, TrendingUp, Award } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { sampleProperties } from '@/lib/insert-sample-properties';
import heroImage from '@/assets/hero-property.jpg';

const Home = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // If no properties exist, add sample properties
      if (!data || data.length === 0) {
        await addSampleProperties();
        return;
      }
      
      setProperties(data || []);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to load properties',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const addSampleProperties = async () => {
    try {
      // Get current user or use a system user ID
      const { data: { user } } = await supabase.auth.getUser();
      const userId = user?.id || '00000000-0000-0000-0000-000000000000'; // Public/demo user

      const propertiesToInsert = sampleProperties.map(prop => ({
        ...prop,
        user_id: userId
      }));

      const { data, error } = await supabase
        .from('properties')
        .insert(propertiesToInsert as any)
        .select();

      if (error) throw error;
      
      setProperties(data || []);
      toast({
        title: 'Demo properties loaded',
        description: `${data?.length || 0} sample properties added for demonstration`,
      });
    } catch (error: any) {
      console.error('Error adding sample properties:', error);
      // Don't show error toast as this is optional
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = propertyType === 'all' || property.property_type === propertyType;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const price = parseFloat(property.price);
      switch (priceRange) {
        case 'low':
          matchesPrice = price < 100000;
          break;
        case 'medium':
          matchesPrice = price >= 100000 && price < 250000;
          break;
        case 'high':
          matchesPrice = price >= 250000;
          break;
      }
    }
    
    return matchesSearch && matchesType && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section - Professional Design */}
      <section className="relative h-[600px] overflow-hidden">
        <img 
          src={heroImage} 
          alt="Beautiful property" 
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-slate-900/50 to-transparent" />
        <div className="container relative mx-auto flex h-full flex-col items-start justify-center px-4 py-12">
          <div className="max-w-2xl">
            <h1 className="mb-4 text-5xl md:text-7xl font-bold text-white leading-tight">
              Find Your Perfect <span className="text-blue-400">Rental Home</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed max-w-xl">
              Explore thousands of verified rental properties. Simple, transparent, and secure.
            </p>
            <Link to="/auth?mode=signup">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base px-8 shadow-lg">
                Start Exploring
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{properties.length}+</div>
              <p className="text-blue-100 text-lg">Properties Listed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">50K+</div>
              <p className="text-blue-100 text-lg">Happy Renters</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">10K+</div>
              <p className="text-blue-100 text-lg">Landlords</p>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="bg-gray-50 py-8 md:py-12 border-b">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Search Properties</h2>
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Location or Title</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-blue-500" />
                  <Input
                    placeholder="Search properties..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-300 text-base"
                  />
                </div>
              </div>
              
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Property Type</label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger className="border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                    <SelectItem value="House">House</SelectItem>
                    <SelectItem value="Condo">Condo</SelectItem>
                    <SelectItem value="Studio">Studio</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">Price Range</label>
                <Select value={priceRange} onValueChange={setPriceRange}>
                  <SelectTrigger className="border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="low">Below ₹1,00,000</SelectItem>
                    <SelectItem value="medium">₹1,00,000 - ₹2,50,000</SelectItem>
                    <SelectItem value="high">Above ₹2,50,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end">
                <Button onClick={fetchProperties} className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  <Search className="mr-2 h-4 w-4" />
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'Property' : 'Properties'} Available
            </h2>
            <p className="text-gray-600">Browse our latest listings</p>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-xl font-medium text-gray-700 mb-2">No properties found</p>
              <p className="text-gray-600">Try adjusting your search filters</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  title={property.title}
                  price={parseFloat(property.price)}
                  location={property.location}
                  propertyType={property.property_type}
                  bedrooms={property.bedrooms}
                  bathrooms={property.bathrooms}
                  area={property.area}
                  imageUrl={property.image_url}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to List Your Property?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of landlords who trust us. It's free to list your property and reach qualified renters.
          </p>
          <Link to="/auth?mode=signup">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
              Start Listing Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;