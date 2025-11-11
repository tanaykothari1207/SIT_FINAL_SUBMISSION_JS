# 🏠 Sample Properties Feature Guide

## ✨ What's New

I've added **automatic sample property loading** to your GharDekho platform! When you visit the Home page, if there are no properties in the database, the system will automatically load 10 demo properties.

---

## 🎯 Features

### **Automatic Demo Properties**
- ✅ **Auto-loads on first visit** - No manual setup needed
- ✅ **10 realistic properties** - Various types and price ranges
- ✅ **High-quality images** - Using Unsplash URLs
- ✅ **Complete details** - Bedrooms, bathrooms, area, description
- ✅ **Responsive grid** - Displays beautifully on all devices

### **Property Types Included**
1. **Luxurious Downtown Apartment** - $2,500/month, 2 bed, 2 bath, 1200 sqft
2. **Cozy Studio Near University** - $1,200/month, 1 bed, 1 bath, 450 sqft
3. **Spacious Family Home** - $3,500/month, 4 bed, 3 bath, 2500 sqft
4. **Modern Condo with City View** - $2,800/month, 1 bed, 1 bath, 750 sqft
5. **Charming Victorian House** - $4,200/month, 3 bed, 2 bath, 2000 sqft
6. **Budget-Friendly Apartment** - $950/month, 1 bed, 1 bath, 550 sqft
7. **Luxury Penthouse** - $5,500/month, 2 bed, 2 bath, 1800 sqft
8. **Beachside Apartment** - $3,200/month, 2 bed, 2 bath, 1100 sqft
9. **Garden Cottage** - $1,800/month, 2 bed, 1 bath, 900 sqft
10. **Professional Office Loft** - $2,100/month, 1 bed, 1 bath, 1000 sqft

---

## 🔧 How It Works

### **Behind the Scenes**

**File: `src/lib/insert-sample-properties.ts`**
```typescript
- Defines sampleProperties array with 10 properties
- Each property includes: title, description, location, type, price, bedrooms, bathrooms, area, image_url
- Exports insertSampleProperties() function for manual insertion
- Exports sampleProperties array for use in Home page
```

**File: `src/pages/Home.tsx`** (Updated)
```typescript
- Imports sampleProperties from library
- Updated fetchProperties() function
- If database has 0 properties:
  - Automatically calls addSampleProperties()
  - Inserts 10 demo properties
  - Shows success toast notification
- Properties display in responsive grid
```

### **Flow**
```
1. User visits Home page
2. fetchProperties() called
3. Query database for properties
4. If properties.length === 0:
   - Call addSampleProperties()
   - Insert 10 sample properties
   - Show toast: "Demo properties loaded"
5. Display properties in grid
```

---

## 🚀 How to Use

### **Automatic Loading (Recommended)**

1. **Open your app**
   ```
   http://localhost:8083/
   ```

2. **View Home page**
   - If database is empty, demo properties load automatically
   - See green success toast at bottom

3. **Browse properties**
   - View all 10 properties in grid
   - Use search and filters
   - Click cards for details
   - Add to favorites (sign in first)

### **Manual Loading (If Needed)**

If you want to manually add sample properties again:

**Option 1: Using Browser Console**
```javascript
// 1. Open DevTools (F12)
// 2. Go to Console tab
// 3. Paste this code:

import { insertSampleProperties } from './lib/insert-sample-properties.ts'
import { supabase } from './integrations/supabase/client.ts'

const { data: { user } } = await supabase.auth.getUser()
if (user) {
  const result = await insertSampleProperties(user.id)
  console.log('Result:', result)
}
```

**Option 2: Call in Component**
```typescript
import { insertSampleProperties } from '@/lib/insert-sample-properties'

// In a useEffect:
useEffect(() => {
  if (user && properties.length === 0) {
    insertSampleProperties(user.id)
  }
}, [user, properties])
```

---

## 📊 Sample Property Structure

Each sample property includes:

```typescript
{
  title: string;           // Property name
  description: string;     // Detailed description
  location: string;        // Address/location
  property_type: string;   // "Apartment", "House", "Studio", "Condo"
  price: number;          // Monthly rent in dollars
  bedrooms: number;       // Number of bedrooms
  bathrooms: number;      // Number of bathrooms
  area: number;          // Square feet
  image_url: string;     // URL to property image
  user_id: string;       // Creator ID (auto-set)
}
```

---

## 🎨 What You Can Do Now

### **With Properties Loaded:**

✅ **Browse Properties**
- See all properties in responsive grid
- Property cards with images, details, and prices
- Smooth hover animations

✅ **Search & Filter**
- Search by location or title
- Filter by property type
- Filter by price range
- Click Search to apply filters

✅ **View Details**
- Click any property card
- See full property details
- View description
- Check specifications (bed, bath, area)

✅ **Save Favorites**
- Click heart icon on property
- Sign in if not already logged in
- View saved properties in Favorites page
- Remove from favorites anytime

✅ **List Your Own**
- Click "List Property" button
- Add your own property details
- Upload custom images
- Your property shows in grid

---

## 🔑 Key Files Modified

### **New File: `src/lib/insert-sample-properties.ts`**
- Contains sample property data
- Exports insertion function
- ~130 lines

### **Updated File: `src/pages/Home.tsx`**
- Added import for sample properties
- Updated fetchProperties() function
- Added addSampleProperties() function
- Now auto-loads demo data if needed
- ~40 lines modified

---

## 🎯 Next Steps

### **1. Test the Feature**
```
1. Open http://localhost:8083/
2. Should see 10 properties loaded
3. Try search and filters
4. Click on property cards
```

### **2. Delete Properties (If Needed)**
```sql
-- In Supabase SQL Editor:
DELETE FROM properties;
-- Then refresh page to reload demo properties
```

### **3. Add Your Own Properties**
1. Sign in / Create account
2. Click "List Property"
3. Fill in details
4. Upload image
5. Submit
6. Your property appears in grid

### **4. Customize Sample Properties**
Edit `src/lib/insert-sample-properties.ts`:
- Change property details
- Update images
- Modify descriptions
- Add/remove properties

---

## 💡 Pro Tips

### **Why Sample Properties?**
- ✅ Makes app usable without data entry
- ✅ Demonstrates all features
- ✅ Great for testing and demos
- ✅ Users see what's possible

### **Best Practice**
- Keep sample data for demos
- Replace with real data for production
- Test search/filters with demo data
- Easy to delete when not needed

### **Customization Ideas**
- Change property types
- Update price ranges
- Modify locations
- Use real local property images
- Add more properties

---

## 🐛 Troubleshooting

### **Properties Not Showing?**

**1. Check Browser Console (F12)**
```
Look for error messages
Check if toast notification appeared
```

**2. Verify Database**
```
Go to Supabase dashboard
Check 'properties' table
Should have 10 rows after loading
```

**3. Clear Browser Cache**
```
Ctrl + Shift + Delete
Clear cache and cookies
Reload page
```

**4. Reset Database**
```sql
-- Delete all properties
DELETE FROM properties;

-- Reload page to re-trigger auto-load
```

### **Images Not Loading?**

- Unsplash URLs used for demo (may have CORS issues)
- Replace with your own image URLs
- Edit `src/lib/insert-sample-properties.ts`
- Update `image_url` for each property

### **Duplicate Properties?**

- Sample properties auto-load only if database is empty
- If you manually insert again, you'll have duplicates
- Delete properties: `DELETE FROM properties;`
- Refresh page to reload once

---

## 📱 Responsive Design

Sample properties display perfectly on:

```
✅ Desktop (1920px+)   - 4 columns
✅ Laptop (1024px+)   - 3 columns
✅ Tablet (768px)     - 2 columns
✅ Mobile (375px+)    - 1 column
```

Test on different screen sizes using DevTools device emulation.

---

## 🎊 Summary

You now have:

✅ **Automatic sample properties** - Loads on first visit
✅ **10 realistic demo properties** - Variety of types and prices
✅ **Professional property cards** - With animations and details
✅ **Full search & filter** - Works with sample data
✅ **Favorites system** - Save properties you like
✅ **Ready for real data** - Easy to add/remove later

**Your GharDekho app is now fully functional with demo data!** 🏠✨

---

## 📞 Questions?

Check these files:
- `src/lib/insert-sample-properties.ts` - Sample data definitions
- `src/pages/Home.tsx` - Auto-loading logic
- `src/components/PropertyCard.tsx` - Card display component
- `PROJECT_LIVE_FINAL_SUMMARY.md` - Full project overview

---

**Version:** 2.0  
**Last Updated:** November 11, 2025  
**Status:** ✅ Working & Ready  

Enjoy your GharDekho platform with demo properties! 🎉
