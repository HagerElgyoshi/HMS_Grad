import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PageHeader from '@/components/shared/PageHeader';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';
import { useData } from '@/contexts/DataContext';
import { Medicine, MedicineCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { LayoutDashboard, Pill, Package, FileText, User, Plus, Edit, Trash2, Search, AlertTriangle, Tag } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/pharmacist', icon: <LayoutDashboard className="h-5 w-5" /> },
  { label: 'Inventory', path: '/pharmacist/inventory', icon: <Package className="h-5 w-5" /> },
  { label: 'Prescriptions', path: '/pharmacist/prescriptions', icon: <FileText className="h-5 w-5" /> },
  { label: 'Dispense', path: '/pharmacist/dispense', icon: <Pill className="h-5 w-5" /> },
  { label: 'Profile', path: '/pharmacist/profile', icon: <User className="h-5 w-5" /> },
];

const PharmacistInventory = () => {
  const { medicines, medicineCategories, addMedicine, updateMedicine, deleteMedicine, addMedicineCategory, deleteMedicineCategory } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [medicineDialog, setMedicineDialog] = useState(false);
  const [categoryDialog, setCategoryDialog] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    category: '',
    manufacturer: '',
    stock: 0,
    minStock: 50,
    price: 0,
    expiryDate: '',
  });
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });

  const filteredMedicines = medicines.filter(
    (med) =>
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockMedicines = medicines.filter(m => m.status === 'low-stock' || m.status === 'out-of-stock');

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMedicine.name || !newMedicine.category || !newMedicine.manufacturer) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (newMedicine.stock < 0 || newMedicine.price < 0) {
      toast.error('Stock and price cannot be negative');
      return;
    }

    const status = newMedicine.stock <= 0 ? 'out-of-stock' : 
                   newMedicine.stock <= newMedicine.minStock ? 'low-stock' : 'in-stock';

    addMedicine({
      ...newMedicine,
      status,
    });

    toast.success('Medicine added successfully');
    setMedicineDialog(false);
    setNewMedicine({
      name: '',
      category: '',
      manufacturer: '',
      stock: 0,
      minStock: 50,
      price: 0,
      expiryDate: '',
    });
  };

  const handleUpdateMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMedicine) return;

    if (newMedicine.stock < 0 || newMedicine.price < 0) {
      toast.error('Stock and price cannot be negative');
      return;
    }

    updateMedicine(editingMedicine.id, {
      ...newMedicine,
    });

    toast.success('Medicine updated successfully');
    setMedicineDialog(false);
    setEditingMedicine(null);
  };

  const handleDeleteMedicine = (id: string) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      deleteMedicine(id);
      toast.success('Medicine deleted');
    }
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.name.trim()) {
      toast.error('Category name is required');
      return;
    }
    addMedicineCategory(newCategory);
    toast.success('Category added');
    setCategoryDialog(false);
    setNewCategory({ name: '', description: '' });
  };

  const handleDeleteCategory = (id: string) => {
    const inUse = medicines.some(m => 
      medicineCategories.find(c => c.id === id)?.name === m.category
    );
    if (inUse) {
      toast.error('Cannot delete category that is in use');
      return;
    }
    deleteMedicineCategory(id);
    toast.success('Category deleted');
  };

  const openEditDialog = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setNewMedicine({
      name: medicine.name,
      category: medicine.category,
      manufacturer: medicine.manufacturer,
      stock: medicine.stock,
      minStock: medicine.minStock,
      price: medicine.price,
      expiryDate: medicine.expiryDate,
    });
    setMedicineDialog(true);
  };

  const columns = [
    { key: 'name', header: 'Medicine Name' },
    { key: 'category', header: 'Category' },
    { key: 'manufacturer', header: 'Manufacturer' },
    { key: 'stock', header: 'Stock', render: (m: Medicine) => (
      <span className={m.stock <= m.minStock ? 'text-destructive font-medium' : ''}>
        {m.stock}
      </span>
    )},
    { key: 'price', header: 'Price', render: (m: Medicine) => `$${m.price.toFixed(2)}` },
    { key: 'expiryDate', header: 'Expiry Date' },
    { key: 'status', header: 'Status', render: (m: Medicine) => <StatusBadge status={m.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (medicine: Medicine) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => openEditDialog(medicine)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleDeleteMedicine(medicine.id)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout navItems={navItems} title="Medicine Inventory">
      <PageHeader
        title="Medicine Inventory"
        description="Manage pharmacy stock and categories"
        action={
          <Dialog open={medicineDialog} onOpenChange={(open) => {
            setMedicineDialog(open);
            if (!open) {
              setEditingMedicine(null);
              setNewMedicine({
                name: '',
                category: '',
                manufacturer: '',
                stock: 0,
                minStock: 50,
                price: 0,
                expiryDate: '',
              });
            }
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Medicine
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}</DialogTitle>
              </DialogHeader>
              <form onSubmit={editingMedicine ? handleUpdateMedicine : handleAddMedicine} className="space-y-4">
                <div>
                  <Label>Medicine Name *</Label>
                  <Input
                    value={newMedicine.name}
                    onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Category *</Label>
                    <Select 
                      value={newMedicine.category} 
                      onValueChange={(value) => setNewMedicine({ ...newMedicine, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {medicineCategories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Manufacturer *</Label>
                    <Input
                      value={newMedicine.manufacturer}
                      onChange={(e) => setNewMedicine({ ...newMedicine, manufacturer: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Stock</Label>
                    <Input
                      type="number"
                      value={newMedicine.stock}
                      onChange={(e) => setNewMedicine({ ...newMedicine, stock: parseInt(e.target.value) || 0 })}
                      min="0"
                    />
                  </div>
                  <div>
                    <Label>Min Stock</Label>
                    <Input
                      type="number"
                      value={newMedicine.minStock}
                      onChange={(e) => setNewMedicine({ ...newMedicine, minStock: parseInt(e.target.value) || 0 })}
                      min="0"
                    />
                  </div>
                  <div>
                    <Label>Price ($)</Label>
                    <Input
                      type="number"
                      value={newMedicine.price}
                      onChange={(e) => setNewMedicine({ ...newMedicine, price: parseFloat(e.target.value) || 0 })}
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>
                <div>
                  <Label>Expiry Date</Label>
                  <Input
                    type="date"
                    value={newMedicine.expiryDate}
                    onChange={(e) => setNewMedicine({ ...newMedicine, expiryDate: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full">
                  {editingMedicine ? 'Update Medicine' : 'Add Medicine'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="low-stock">
            Low Stock
            {lowStockMedicines.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-destructive text-destructive-foreground rounded-full text-xs">
                {lowStockMedicines.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory">
          <div className="mb-4">
            <div className="relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search medicines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <DataTable data={filteredMedicines} columns={columns} />
        </TabsContent>

        <TabsContent value="low-stock">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                Low Stock Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              {lowStockMedicines.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">All medicines are adequately stocked</p>
              ) : (
                <DataTable data={lowStockMedicines} columns={columns} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Tag className="h-5 w-5" />
                Medicine Categories
              </CardTitle>
              <Dialog open={categoryDialog} onOpenChange={setCategoryDialog}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Category</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddCategory} className="space-y-4">
                    <div>
                      <Label>Category Name *</Label>
                      <Input
                        value={newCategory.name}
                        onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Input
                        value={newCategory.description}
                        onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="w-full">Add Category</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {medicineCategories.map((category) => (
                  <div key={category.id} className="p-4 border rounded-lg flex items-start justify-between">
                    <div>
                      <p className="font-medium">{category.name}</p>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteCategory(category.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default PharmacistInventory;
