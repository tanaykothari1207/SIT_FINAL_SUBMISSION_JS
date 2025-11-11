// Sample Properties Insertion Script
// Run this in the browser console or integrate into your app

import { supabase } from '@/integrations/supabase/client';

export const sampleProperties = [
  {
    title: "Luxurious Downtown Apartment",
    description: "Beautiful 2-bedroom apartment in the heart of downtown with modern amenities",
    location: "123 Main St, Downtown",
    property_type: "Apartment",
    price: 200000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    image_url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Cozy Studio Near University",
    description: "Perfect for students. Studio apartment close to campus with furnished interior",
    location: "456 University Ave, College District",
    property_type: "Studio",
    price: 95000,
    bedrooms: 1,
    bathrooms: 1,
    area: 450,
    image_url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Spacious Family Home",
    description: "4-bedroom suburban home with backyard and garage, ideal for families",
    location: "789 Oak Street, Suburbs",
    property_type: "House",
    price: 280000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    image_url: "https://images.unsplash.com/photo-1570129477492-45ec003f2a0b?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Modern Condo with City View",
    description: "Sleek 1-bedroom condo with floor-to-ceiling windows and city skyline views",
    location: "321 Sky Tower, Downtown",
    property_type: "Condo",
    price: 225000,
    bedrooms: 1,
    bathrooms: 1,
    area: 750,
    image_url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Charming Victorian House",
    description: "Historic Victorian home with original hardwood floors and high ceilings",
    location: "654 Heritage Lane, Historic District",
    property_type: "House",
    price: 335000,
    bedrooms: 3,
    bathrooms: 2,
    area: 2000,
    image_url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Budget-Friendly Apartment",
    description: "Affordable 1-bedroom apartment with basic amenities",
    location: "111 Elm Street, Midtown",
    property_type: "Apartment",
    price: 75000,
    bedrooms: 1,
    bathrooms: 1,
    area: 550,
    image_url: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Luxury Penthouse",
    description: "Ultra-modern penthouse with rooftop terrace and premium finishes",
    location: "999 Tower Peak, Downtown",
    property_type: "Condo",
    price: 440000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1800,
    image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Beachside Apartment",
    description: "Stunning ocean view apartment just steps away from the beach",
    location: "Beach Road 500, Coastal Area",
    property_type: "Apartment",
    price: 256000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    image_url: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Garden Cottage",
    description: "Charming cottage with beautiful garden and outdoor space",
    location: "234 Garden Path, Residential Area",
    property_type: "House",
    price: 144000,
    bedrooms: 2,
    bathrooms: 1,
    area: 900,
    image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  },
  {
    title: "Professional Office Loft",
    description: "Converted industrial loft with creative space and open floor plan",
    location: "567 Industrial Ave, Arts District",
    property_type: "Condo",
    price: 168000,
    bedrooms: 1,
    bathrooms: 1,
    area: 1000,
    image_url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=900&fit=crop&crop=entropy&cs=tinysrgb&q=80"
  }
];

export const insertSampleProperties = async (userId: string) => {
  try {
    console.log('🚀 Starting to insert sample properties...');
    
    const propertiesToInsert = sampleProperties.map(prop => ({
      ...prop,
      user_id: userId
    }));

    const { data, error } = await supabase
      .from('properties')
      .insert(propertiesToInsert)
      .select();

    if (error) {
      console.error('❌ Error inserting properties:', error);
      return { success: false, error: error.message };
    }

    console.log('✅ Successfully inserted properties:', data);
    return { success: true, count: data?.length || 0 };
  } catch (error: any) {
    console.error('❌ Exception:', error);
    return { success: false, error: error.message };
  }
};

// Usage in browser console:
// 1. Open browser DevTools (F12)
// 2. Go to Console tab
// 3. Run: 
//    import { insertSampleProperties } from './lib/insert-sample-properties'
//    insertSampleProperties('YOUR_USER_ID')
//
// OR call it from your component:
//    useEffect(() => {
//      if (user && properties.length === 0) {
//        insertSampleProperties(user.id);
//      }
//    }, [user]);
