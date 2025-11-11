# 🎨 Profile Page Visual Reference

## Tab Overview

### **1️⃣ OVERVIEW TAB** (Default view)

```
┌─────────────────────────────────────────────────────────┐
│  My Profile                              [Sign Out]     │
│  Manage your account, properties, preferences           │
└─────────────────────────────────────────────────────────┘

TABS:
[👤 Overview] [🏠 Properties] [❤️ Favorites] [📄 Activity] [⚙️ Settings]

CONTENT:
┌──────────────────────────────────┐  ┌─────────────────┐
│ Profile Information    [Edit]    │  │  Statistics     │
├──────────────────────────────────┤  ├─────────────────┤
│                                  │  │                 │
│  👤 Avatar (Initials)           │  │ 🏠 Properties   │
│  John Doe                        │  │    5            │
│  📧 john@example.com             │  │                 │
│  [Admin Badge]                   │  │ ❤️ Favorites    │
│                                  │  │    12           │
├──────────────────────────────────┤  ├─────────────────┤
│ Full Name: John Doe              │  │ Quick Actions   │
│ Email: john@example.com          │  │                 │
│ Created: January 15, 2025        │  │ ✏️ List New    │
│                                  │  │ 🏠 My Properties│
│                                  │  │ ❤️ My Favorites │
└──────────────────────────────────┘  └─────────────────┘
```

**Key Features:**
- Avatar with user initials
- Editable full name
- Non-editable email
- Account creation date
- Admin/User role badge
- Property and favorite counts
- Direct navigation buttons

---

### **2️⃣ PROPERTIES TAB**

#### **With Properties:**
```
┌──────────────────────────────────────────────────┐
│ My Listed Properties                    [Add]    │
├──────────────────────────────────────────────────┤
│                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────┐│
│  │  [🖼️ Image] │  │  [🖼️ Image] │  │[🖼️ Image]││
│  │  zooms →    │  │             │  │          ││
│  │             │  │             │  │          ││
│  │ Apartment   │  │ Villa       │  │ House    ││
│  │📍 Brooklyn  │  │📍 Queens    │  │📍 Manhattan
│  │🛏️ 2 🚿 1   │  │🛏️ 3 🚿 2   │  │🛏️ 4 🚿 3 ││
│  │$2,500/mo   │  │$3,200/mo   │  │$4,100/mo││
│  └─────────────┘  └─────────────┘  └──────────┘│
│                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────┐│
│  │             │  │             │  │          ││
│  │  Studio     │  │  Condo      │  │Townhouse ││
│  │             │  │             │  │          ││
│  │$1,800/mo   │  │$2,900/mo   │  │$3,500/mo││
│  └─────────────┘  └─────────────┘  └──────────┘│
└──────────────────────────────────────────────────┘
```

**Grid Layout:**
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column

**Card Features:**
- Property image with hover zoom
- Property type badge
- Location with map pin icon
- Beds, baths, area
- Monthly rent (blue text)
- Heart icon for favorites

#### **Empty State:**
```
┌──────────────────────────────────────────────────┐
│ My Listed Properties                    [Add]    │
├──────────────────────────────────────────────────┤
│                                                  │
│                      🏠                          │
│              No properties yet                   │
│                                                  │
│  Start listing properties to get renters        │
│  interested in your properties                  │
│                                                  │
│        [List Your First Property]               │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

### **3️⃣ FAVORITES TAB**

Same layout as Properties tab but showing saved properties.

#### **With Favorites:**
```
┌──────────────────────────────────────────────────┐
│ Saved Properties (Up to 6 shown)                 │
├──────────────────────────────────────────────────┤
│  [Favorite Card] [Favorite Card] [Favorite Card]│
│  [Favorite Card] [Favorite Card] [Favorite Card]│
└──────────────────────────────────────────────────┘
```

#### **Empty State:**
```
┌──────────────────────────────────────────────────┐
│ Saved Properties                                 │
├──────────────────────────────────────────────────┤
│                                                  │
│                      ❤️                          │
│              No favorites yet                    │
│                                                  │
│  Browse and save properties you're              │
│  interested in viewing later                    │
│                                                  │
│          [Explore Properties]                   │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

### **4️⃣ ACTIVITY TAB**

```
┌──────────────────────────────────────────────────┐
│ Recent Activity                                  │
│ Your recent actions and updates                 │
├──────────────────────────────────────────────────┤
│                                                  │
│ 👤 Profile Updated              Recently       │
│    Your profile information was updated          │
│                                                  │
│ 🏠 Property Listed              Recently       │
│    5 properties are live                        │
│                                                  │
│ ❤️ Favorites Added              Recently       │
│    You've saved 12 properties                   │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Activity Types:**
- Profile Updated → 👤 icon
- Property Listed → 🏠 icon
- Favorites Added → ❤️ icon

**Future Activities:**
- Inquiry Received → 💬 icon
- Message Sent → ✉️ icon
- Property Rented → ✅ icon

---

### **5️⃣ SETTINGS TAB**

```
┌──────────────────────────────────────────────────┐
│ Account Settings                                 │
│ Manage your account preferences                 │
├──────────────────────────────────────────────────┤
│                                                  │
│ NOTIFICATIONS                                   │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ 🔔 New Inquiries           [Toggle ✓]   │   │
│ │ Get notified when someone inquires       │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ 💰 Price Updates           [Toggle ✓]   │   │
│ │ Get notified about price changes         │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ PRIVACY                                         │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ 👁️ Public Profile            [Toggle ✓]  │   │
│ │ Allow others to see your profile         │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ ┌──────────────────────────────────────────┐   │
│ │ ☎️ Show Phone Number      [Toggle  ]    │   │
│ │ Display your contact information         │   │
│ └──────────────────────────────────────────┘   │
│                                                  │
│ ⚠️ DANGER ZONE                                   │
│                                                  │
│            [Delete Account]                    │
│  Warning: This action cannot be undone.        │
│  All your data will be permanently deleted.    │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## 🎨 Color Scheme

### **Component Colors**

```
BUTTONS
├─ Primary (Blue): #2563EB
│  └─ List New Property, Save Changes
│
├─ Secondary (Gray): Gray-100/600
│  └─ My Properties, Edit, Cancel
│
├─ Destructive (Red): Red-600
│  └─ Delete Account
│
└─ Ghost (Transparent): Hover bg-gray-50
   └─ Tab buttons, quick actions

STATS CARDS
├─ Properties: Blue gradient (from-blue-50 to-indigo-50)
│  └─ Title: Gray, Number: Blue-600
│
└─ Favorites: Red gradient (from-red-50 to-pink-50)
   └─ Title: Gray, Number: Red-600

TEXT
├─ Primary: Gray-900 (dark)
├─ Secondary: Gray-700 (medium)
├─ Muted: Gray-600 (light)
├─ Links: Blue-600 (on hover → Blue-700)
└─ Danger: Red-600 (for delete actions)

BACKGROUNDS
├─ Page: White/bg-background
├─ Cards: White with 1px gray border
├─ Inputs: Muted gray
├─ Badges: Blue (gradient)
└─ Danger zone: Red text on white

ICONS
├─ Primary Icons: Gray-700
├─ Stat Icons: Blue-600 or Red-600
├─ Hover Icons: Blue-600
└─ Disabled Icons: Gray-400
```

---

## 📏 Spacing & Sizing

### **Container**
- Desktop padding: 32px (px-4)
- Mobile padding: 16px (px-4)
- Max width: 1280px (container)

### **Cards**
- Padding: 24px (p-6)
- Border: 1px gray
- Rounded: 8px (rounded-lg)
- Gap between: 24px (gap-6)

### **Tabs**
- Padding: 8px (p-1)
- Gap: 8px (gap-4)
- Height: 40px (h-10)
- Font: 14px (sm)

### **Avatars**
- Size: 96px (h-24 w-24)
- Font size: 24px (text-2xl)
- Rounded: full circle

### **Grid Layouts**
- Desktop: 3 columns (lg:grid-cols-3)
- Tablet: 2 columns (md:grid-cols-2)
- Mobile: 1 column (grid-cols-1)
- Gap: 24px (gap-6)

---

## 🎬 Animations

### **Hover Effects**
```
Buttons:
- Background fade: 150ms ease-in-out
- Text color: 150ms ease-in-out
- Shadow increase: 150ms ease-in-out

Links:
- Color change: 200ms ease
- Underline appear: 200ms ease

Tab Transitions:
- Content fade: 200ms ease-in-out
- Border slide: 200ms ease-in-out
```

### **Tab Switching**
```
Content changes with smooth transition:
1. Old content fades out (200ms)
2. New content fades in (200ms)
3. activeTab state updates
4. Content re-renders smoothly
```

---

## 📱 Responsive Behavior

### **Mobile (375px)**
```
┌─────────────────┐
│ RENT HAVEN 🍔   │
├─────────────────┤
│ Tab 1 │ Tab 2  │  ← 2 tabs per row
│ Tab 3 │ Tab 4  │
│ Tab 5 │        │
├─────────────────┤
│ Content         │
│ (1 column grid) │
│                 │
└─────────────────┘
```

### **Tablet (768px)**
```
┌─────────────────────────────┐
│ RENT HAVEN    Profile        │
├─────────────────────────────┤
│ T1  T2  T3  T4  T5          │  ← All tabs visible
├─────────────────────────────┤
│ [Card]    [Card]            │  ← 2 columns
│ [Card]    [Card]            │
└─────────────────────────────┘
```

### **Desktop (1024px+)**
```
┌──────────────────────────────────────┐
│ RENT HAVEN  [Nav Items]  Profile     │
├──────────────────────────────────────┤
│ T1  T2  T3  T4  T5                   │  ← All tabs visible
├──────────────────────────────────────┤
│ [Card] [Card] [Card]                 │  ← 3 columns
│ [Card] [Card] [Card]                 │
└──────────────────────────────────────┘
```

---

## ⚡ Interactive Elements

### **Edit Profile Flow**
```
View Mode
    ↓
[Click "Edit" Button]
    ↓
Edit Mode (full_name becomes input)
    ↓
[Type new name]
    ↓
[Save Changes] or [Cancel]
    ↓
→ Save: Updates Supabase, shows toast, exits edit
→ Cancel: Reverts changes, exits edit
```

### **Tab Navigation**
```
Overview Tab (selected)
    ↓
[Click Properties Tab]
    ↓
activeTab → 'properties'
    ↓
TabsContent re-renders
    ↓
Properties grid displays
```

### **Quick Actions**
```
[List New Property]
    ↓ Navigate to /add-property

[My Properties]
    ↓ Navigate to /my-properties

[My Favorites]
    ↓ Navigate to /favorites
```

---

## 🔔 Toast Notifications

### **Save Profile Success**
```
┌──────────────────────────┐
│ ✅ Success              │
│ Profile updated         │
│ successfully            │
└──────────────────────────┘
```

### **Save Profile Error**
```
┌──────────────────────────┐
│ ❌ Error                │
│ Failed to update        │
│ profile                 │
└──────────────────────────┘
```

---

## 🎯 States & Indicators

### **Loading State**
```
While fetching profile data:
    ⊙ Spinning loader in center of screen
```

### **Edit Mode Indicators**
```
Edit Mode ON:
├─ "Edit" button → hidden
├─ Full name field → becomes <Input />
├─ "Save Changes" button → visible
└─ "Cancel" button → visible

Edit Mode OFF:
├─ "Edit" button → visible
├─ Full name field → <p> display text
├─ "Save Changes" button → hidden
└─ "Cancel" button → hidden
```

### **Tab Active State**
```
Active Tab:
├─ Background: Gray-100
├─ Text color: Blue-600
└─ Bottom border: Blue-600

Inactive Tab:
├─ Background: Transparent
├─ Text color: Gray-700
└─ Bottom border: Transparent (on hover: Gray-200)
```

---

## 📐 Layout Grid

### **Overview Tab Grid**
```
┌─────────────────────────────────────────────────┐
│ Left (lg:col-span-2) │ Right (col-span-1)      │
│ Profile Card         │ Statistics Card          │
│                      │ Quick Actions Card       │
│                      │                          │
└─────────────────────────────────────────────────┘
```

### **Properties Tab Grid**
```
┌─────────────────────────────────────────────────┐
│ Desktop: 3 columns                              │
│ [Card]  [Card]  [Card]                          │
│ [Card]  [Card]  [Card]                          │
│                                                  │
│ Tablet: 2 columns                               │
│ [Card]  [Card]                                  │
│ [Card]  [Card]                                  │
│                                                  │
│ Mobile: 1 column                                │
│ [Card]                                          │
│ [Card]                                          │
└─────────────────────────────────────────────────┘
```

---

## 🎉 Summary

The Profile Page provides a **professional, modern dashboard** with:

✅ Clean, organized 5-tab interface
✅ Professional color scheme (blue primary, red accents)
✅ Responsive design for all devices
✅ Smooth animations and transitions
✅ Clear visual hierarchy
✅ Intuitive navigation
✅ Empty states with helpful CTAs
✅ Consistent with site design system

All visual elements follow modern UX/UI best practices! 🚀

