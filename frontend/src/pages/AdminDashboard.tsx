import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { Trash2, Edit, Search, Filter, X, UserCheck, UserX, ArrowUpDown } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { format } from 'date-fns';

interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  property_type: string;
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
  user_id: string;
  user?: {
    email: string;
    full_name: string | null;
  };
}

interface UserProfile {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  role: 'admin' | 'user';
}

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('properties');
  const [properties, setProperties] = useState<Property[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperties, setSelectedProperties] = useState<Set<string>>(new Set());
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'property' | 'user'; id: string } | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  // Property filters
  const [propertyFilters, setPropertyFilters] = useState({
    search: '',
    propertyType: 'all',
    priceMin: '',
    priceMax: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
  });

  // User filters
  const [userFilters, setUserFilters] = useState({
    search: '',
    role: 'all',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([fetchProperties(), fetchUsers()]);
    setLoading(false);
  };

  const fetchProperties = async () => {
    try {
      const { data: propertiesData, error: propertiesError } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false });

      if (propertiesError) throw propertiesError;

      // Fetch profiles for all unique user IDs
      const userIds = [...new Set(propertiesData?.map(p => p.user_id) || [])];
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('id, email, full_name')
        .in('id', userIds);

      if (profilesError) throw profilesError;

      // Map profiles to properties
      const profileMap = new Map(profilesData?.map(p => [p.id, p]) || []);
      const propertiesWithUsers = (propertiesData || []).map(property => ({
        ...property,
        user: profileMap.get(property.user_id),
      }));

      setProperties(propertiesWithUsers);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to load properties',
        variant: 'destructive',
      });
    }
  };

  const fetchUsers = async () => {
    try {
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (profilesError) throw profilesError;

      const { data: roles, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, role');

      if (rolesError) throw rolesError;

      const roleMap = new Map(roles?.map(r => [r.user_id, r.role]) || []);

      const usersWithRoles: UserProfile[] = (profiles || []).map(profile => ({
        id: profile.id,
        email: profile.email,
        full_name: profile.full_name,
        created_at: profile.created_at,
        role: roleMap.get(profile.id) || 'user',
      }));

      setUsers(usersWithRoles);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: 'Failed to load users',
        variant: 'destructive',
      });
    }
  };

  const handleSort = (key: string) => {
    setSortConfig(prev => {
      if (prev?.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  const sortedProperties = [...properties].sort((a, b) => {
    if (!sortConfig) return 0;
    const { key, direction } = sortConfig;
    let aVal: any = a[key as keyof Property];
    let bVal: any = b[key as keyof Property];

    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  const filteredProperties = sortedProperties.filter(property => {
    const matchesSearch = 
      property.title.toLowerCase().includes(propertyFilters.search.toLowerCase()) ||
      property.location.toLowerCase().includes(propertyFilters.search.toLowerCase()) ||
      property.description.toLowerCase().includes(propertyFilters.search.toLowerCase());
    
    const matchesType = propertyFilters.propertyType === 'all' || property.property_type === propertyFilters.propertyType;
    const matchesLocation = !propertyFilters.location || property.location.toLowerCase().includes(propertyFilters.location.toLowerCase());
    const matchesPriceMin = !propertyFilters.priceMin || property.price >= parseFloat(propertyFilters.priceMin);
    const matchesPriceMax = !propertyFilters.priceMax || property.price <= parseFloat(propertyFilters.priceMax);
    const matchesBedrooms = !propertyFilters.bedrooms || property.bedrooms === parseInt(propertyFilters.bedrooms);
    const matchesBathrooms = !propertyFilters.bathrooms || property.bathrooms === parseInt(propertyFilters.bathrooms);

    return matchesSearch && matchesType && matchesLocation && matchesPriceMin && matchesPriceMax && matchesBedrooms && matchesBathrooms;
  });

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.email.toLowerCase().includes(userFilters.search.toLowerCase()) ||
      (user.full_name && user.full_name.toLowerCase().includes(userFilters.search.toLowerCase()));
    const matchesRole = userFilters.role === 'all' || user.role === userFilters.role;
    return matchesSearch && matchesRole;
  });

  const handlePropertySelect = (id: string) => {
    setSelectedProperties(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleUserSelect = (id: string) => {
    setSelectedUsers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleSelectAllProperties = () => {
    if (selectedProperties.size === filteredProperties.length) {
      setSelectedProperties(new Set());
    } else {
      setSelectedProperties(new Set(filteredProperties.map(p => p.id)));
    }
  };

  const handleSelectAllUsers = () => {
    if (selectedUsers.size === filteredUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(filteredUsers.map(u => u.id)));
    }
  };

  const handleBulkDeleteProperties = async () => {
    if (selectedProperties.size === 0) return;

    try {
      const { error } = await supabase
        .from('properties')
        .delete()
        .in('id', Array.from(selectedProperties));

      if (error) throw error;

      toast({
        title: 'Success',
        description: `Deleted ${selectedProperties.size} property(ies)`,
      });

      setSelectedProperties(new Set());
      fetchProperties();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleBulkDeleteUsers = async () => {
    if (selectedUsers.size === 0) return;

    try {
      // Note: Deleting users from auth.users requires admin privileges
      // This will delete their profiles and roles
      const { error } = await supabase
        .from('profiles')
        .delete()
        .in('id', Array.from(selectedUsers));

      if (error) throw error;

      toast({
        title: 'Success',
        description: `Deleted ${selectedUsers.size} user(s)`,
      });

      setSelectedUsers(new Set());
      fetchUsers();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleBulkUpdateUserRoles = async (role: 'admin' | 'user') => {
    if (selectedUsers.size === 0) return;

    try {
      const updates = Array.from(selectedUsers).map(userId => ({
        user_id: userId,
        role,
      }));

      // Delete existing roles
      await supabase
        .from('user_roles')
        .delete()
        .in('user_id', Array.from(selectedUsers));

      // Insert new roles
      const { error } = await supabase
        .from('user_roles')
        .insert(updates);

      if (error) throw error;

      toast({
        title: 'Success',
        description: `Updated ${selectedUsers.size} user(s) to ${role}`,
      });

      setSelectedUsers(new Set());
      fetchUsers();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      if (deleteTarget.type === 'property') {
        const { error } = await supabase
          .from('properties')
          .delete()
          .eq('id', deleteTarget.id);

        if (error) throw error;
        fetchProperties();
      } else {
        const { error } = await supabase
          .from('profiles')
          .delete()
          .eq('id', deleteTarget.id);

        if (error) throw error;
        fetchUsers();
      }

      toast({
        title: 'Success',
        description: `${deleteTarget.type} deleted successfully`,
      });

      setDeleteDialogOpen(false);
      setDeleteTarget(null);
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  };

  const clearPropertyFilters = () => {
    setPropertyFilters({
      search: '',
      propertyType: 'all',
      priceMin: '',
      priceMax: '',
      location: '',
      bedrooms: '',
      bathrooms: '',
    });
  };

  const clearUserFilters = () => {
    setUserFilters({
      search: '',
      role: 'all',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage all properties and users</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="properties">Properties ({filteredProperties.length})</TabsTrigger>
            <TabsTrigger value="users">Users ({filteredUsers.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="properties" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Properties Management</CardTitle>
                <CardDescription>View and manage all properties in the system</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Advanced Filters */}
                <div className="mb-6 space-y-4 border-b pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      <span className="font-medium">Advanced Filters</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={clearPropertyFilters}>
                      <X className="h-4 w-4 mr-2" />
                      Clear
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>Search</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Title, location, description..."
                          value={propertyFilters.search}
                          onChange={(e) => setPropertyFilters({ ...propertyFilters, search: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Property Type</Label>
                      <Select
                        value={propertyFilters.propertyType}
                        onValueChange={(value) => setPropertyFilters({ ...propertyFilters, propertyType: value })}
                      >
                        <SelectTrigger>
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

                    <div className="space-y-2">
                      <Label>Location</Label>
                      <Input
                        placeholder="Filter by location..."
                        value={propertyFilters.location}
                        onChange={(e) => setPropertyFilters({ ...propertyFilters, location: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Bedrooms</Label>
                      <Input
                        type="number"
                        placeholder="Any"
                        value={propertyFilters.bedrooms}
                        onChange={(e) => setPropertyFilters({ ...propertyFilters, bedrooms: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Min Price</Label>
                      <Input
                        type="number"
                        placeholder="Min price"
                        value={propertyFilters.priceMin}
                        onChange={(e) => setPropertyFilters({ ...propertyFilters, priceMin: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Max Price</Label>
                      <Input
                        type="number"
                        placeholder="Max price"
                        value={propertyFilters.priceMax}
                        onChange={(e) => setPropertyFilters({ ...propertyFilters, priceMax: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Bathrooms</Label>
                      <Input
                        type="number"
                        placeholder="Any"
                        value={propertyFilters.bathrooms}
                        onChange={(e) => setPropertyFilters({ ...propertyFilters, bathrooms: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Bulk Actions */}
                {selectedProperties.size > 0 && (
                  <div className="mb-4 flex items-center justify-between rounded-lg border bg-muted p-4">
                    <span className="text-sm font-medium">
                      {selectedProperties.size} property(ies) selected
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={handleBulkDeleteProperties}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Selected
                      </Button>
                    </div>
                  </div>
                )}

                {/* Properties Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">
                          <Checkbox
                            checked={selectedProperties.size === filteredProperties.length && filteredProperties.length > 0}
                            onCheckedChange={handleSelectAllProperties}
                          />
                        </TableHead>
                        <TableHead>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 -ml-3"
                            onClick={() => handleSort('title')}
                          >
                            Title
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          </Button>
                        </TableHead>
                        <TableHead>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 -ml-3"
                            onClick={() => handleSort('location')}
                          >
                            Location
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          </Button>
                        </TableHead>
                        <TableHead>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 -ml-3"
                            onClick={() => handleSort('property_type')}
                          >
                            Type
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          </Button>
                        </TableHead>
                        <TableHead>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 -ml-3"
                            onClick={() => handleSort('price')}
                          >
                            Price
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          </Button>
                        </TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 -ml-3"
                            onClick={() => handleSort('created_at')}
                          >
                            Created
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                          </Button>
                        </TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center py-8">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
                          </TableCell>
                        </TableRow>
                      ) : filteredProperties.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                            No properties found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredProperties.map((property) => (
                          <TableRow key={property.id}>
                            <TableCell>
                              <Checkbox
                                checked={selectedProperties.has(property.id)}
                                onCheckedChange={() => handlePropertySelect(property.id)}
                              />
                            </TableCell>
                            <TableCell className="font-medium">{property.title}</TableCell>
                            <TableCell>{property.location}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{property.property_type}</Badge>
                            </TableCell>
                            <TableCell>₹{property.price.toLocaleString('en-IN')}</TableCell>
                            <TableCell>
                              {property.user ? (
                                <div>
                                  <div className="font-medium">{property.user.full_name || 'N/A'}</div>
                                  <div className="text-sm text-muted-foreground">{property.user.email}</div>
                                </div>
                              ) : (
                                'N/A'
                              )}
                            </TableCell>
                            <TableCell>
                              {format(new Date(property.created_at), 'MMM dd, yyyy')}
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setDeleteTarget({ type: 'property', id: property.id });
                                  setDeleteDialogOpen(true);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Users Management</CardTitle>
                <CardDescription>View and manage all users in the system</CardDescription>
              </CardHeader>
              <CardContent>
                {/* User Filters */}
                <div className="mb-6 space-y-4 border-b pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      <span className="font-medium">Filters</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={clearUserFilters}>
                      <X className="h-4 w-4 mr-2" />
                      Clear
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Search</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Email or name..."
                          value={userFilters.search}
                          onChange={(e) => setUserFilters({ ...userFilters, search: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Role</Label>
                      <Select
                        value={userFilters.role}
                        onValueChange={(value) => setUserFilters({ ...userFilters, role: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Roles</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="user">User</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Bulk Actions */}
                {selectedUsers.size > 0 && (
                  <div className="mb-4 flex items-center justify-between rounded-lg border bg-muted p-4">
                    <span className="text-sm font-medium">
                      {selectedUsers.size} user(s) selected
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleBulkUpdateUserRoles('admin')}
                      >
                        <UserCheck className="h-4 w-4 mr-2" />
                        Make Admin
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleBulkUpdateUserRoles('user')}
                      >
                        <UserX className="h-4 w-4 mr-2" />
                        Make User
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={handleBulkDeleteUsers}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Selected
                      </Button>
                    </div>
                  </div>
                )}

                {/* Users Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">
                          <Checkbox
                            checked={selectedUsers.size === filteredUsers.length && filteredUsers.length > 0}
                            onCheckedChange={handleSelectAllUsers}
                          />
                        </TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Full Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
                          </TableCell>
                        </TableRow>
                      ) : filteredUsers.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                            No users found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredUsers.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell>
                              <Checkbox
                                checked={selectedUsers.has(user.id)}
                                onCheckedChange={() => handleUserSelect(user.id)}
                              />
                            </TableCell>
                            <TableCell className="font-medium">{user.email}</TableCell>
                            <TableCell>{user.full_name || 'N/A'}</TableCell>
                            <TableCell>
                              <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                                {user.role}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {format(new Date(user.created_at), 'MMM dd, yyyy')}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={async () => {
                                    try {
                                      const newRole = user.role === 'admin' ? 'user' : 'admin';
                                      
                                      // Delete existing role
                                      await supabase
                                        .from('user_roles')
                                        .delete()
                                        .eq('user_id', user.id);

                                      // Insert new role
                                      const { error } = await supabase
                                        .from('user_roles')
                                        .insert({ user_id: user.id, role: newRole });

                                      if (error) throw error;

                                      toast({
                                        title: 'Success',
                                        description: `User role updated to ${newRole}`,
                                      });

                                      fetchUsers();
                                    } catch (error: any) {
                                      toast({
                                        title: 'Error',
                                        description: error.message,
                                        variant: 'destructive',
                                      });
                                    }
                                  }}
                                >
                                  {user.role === 'admin' ? (
                                    <UserX className="h-4 w-4" />
                                  ) : (
                                    <UserCheck className="h-4 w-4" />
                                  )}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    setDeleteTarget({ type: 'user', id: user.id });
                                    setDeleteDialogOpen(true);
                                  }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the {deleteTarget?.type}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteTarget(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;
