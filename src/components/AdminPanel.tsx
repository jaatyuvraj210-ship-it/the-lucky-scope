import React, { useState, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Plus, 
  Trash2, 
  Edit, 
  LogOut, 
  Lock, 
  User, 
  Image as ImageIcon, 
  Tag, 
  ShoppingBag, 
  TrendingUp, 
  Folder, 
  DollarSign, 
  CheckCircle2, 
  Eye, 
  Users, 
  FileText, 
  Sparkles,
  ChevronRight,
  RefreshCw,
  Camera
} from 'lucide-react';
import { Product, Category, OrderDetails, Customer, OrderStatus } from '../types';
import { 
  fetchProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct,
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  fetchOrders,
  updateOrderStatus,
  fetchCustomers
} from '../firebaseService';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshData: () => void; // Trigger catalog update on main page
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose, onRefreshData }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Tabs: 'dashboard' | 'products' | 'categories' | 'orders' | 'customers'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'categories' | 'orders' | 'customers'>('dashboard');

  // Database lists
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<OrderDetails[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Forms / Modals state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<{
    name: string;
    price: string;
    salePrice: string;
    category: string;
    image: string;
    images: string[];
    stock: number;
    description: string;
    isFeatured: boolean;
    isTrending: boolean;
  }>({
    name: '',
    price: '',
    salePrice: '',
    category: 'Bracelets',
    image: '',
    images: [],
    stock: 10,
    description: '',
    isFeatured: false,
    isTrending: false
  });

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    image: ''
  });

  const [selectedOrder, setSelectedOrder] = useState<OrderDetails | null>(null);

  // Auto IDs for accessibility
  const usernameId = useId();
  const passwordId = useId();
  const productNameId = useId();
  const productPriceId = useId();
  const productSalePriceId = useId();
  const productCategoryId = useId();
  const productStockId = useId();
  const productDescId = useId();
  const categoryNameId = useId();

  // Authentication check on load
  useEffect(() => {
    const isAuth = localStorage.getItem('lilyy_admin_auth') === 'true';
    if (isAuth) {
      setIsAuthenticated(true);
      loadAdminData();
    }
  }, []);

  const loadAdminData = async () => {
    setIsLoading(true);
    try {
      const [prodList, catList, orderList, custList] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
        fetchOrders(),
        fetchCustomers()
      ]);
      setProducts(prodList);
      setCategories(catList);
      setOrders(orderList);
      setCustomers(custList);
    } catch (err) {
      console.error('Error loading admin data', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password === 'password') {
      setIsAuthenticated(true);
      setError('');
      localStorage.setItem('lilyy_admin_auth', 'true');
      loadAdminData();
    } else {
      setError('Invalid username or password bestie! Try admin / password 💕');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('lilyy_admin_auth');
    setUsername('');
    setPassword('');
  };

  // Image upload and optimization / compression helper (convert to base64 with maximum width constraints)
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, isMultiple = false) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: any) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          // Compress the image using HTML Canvas
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 600;
          let width = img.width;
          let height = img.height;

          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            // Low quality compression (0.7) for speed and lightweight saving
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
            
            if (isMultiple) {
              setProductForm(prev => ({
                ...prev,
                images: [...prev.images, compressedBase64],
                image: prev.image || compressedBase64 // Set as main image if empty
              }));
            } else {
              setProductForm(prev => ({
                ...prev,
                image: compressedBase64,
                images: prev.images.length === 0 ? [compressedBase64] : prev.images
              }));
            }
          }
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  // Categories helper image upload
  const handleCategoryImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 400;
        let width = img.width;
        let height = img.height;

        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.7);
          setCategoryForm(prev => ({ ...prev, image: compressed }));
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Create or Update Product
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const productPayload: Omit<Product, 'id'> & { id?: string } = {
      name: productForm.name,
      price: parseFloat(productForm.price),
      salePrice: productForm.salePrice ? parseFloat(productForm.salePrice) : undefined,
      category: productForm.category,
      image: productForm.image || 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
      images: productForm.images.length > 0 ? productForm.images : [productForm.image],
      stock: productForm.stock,
      description: productForm.description,
      isFeatured: productForm.isFeatured,
      isTrending: productForm.isTrending,
      id: editingProduct?.id
    };

    setIsLoading(true);
    if (editingProduct) {
      await updateProduct({ ...productPayload, id: editingProduct.id } as Product);
    } else {
      await addProduct(productPayload);
    }

    await loadAdminData();
    onRefreshData();
    setIsProductModalOpen(false);
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      salePrice: '',
      category: 'Bracelets',
      image: '',
      images: [],
      stock: 10,
      description: '',
      isFeatured: false,
      isTrending: false
    });
  };

  // Create or Update Category
  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const catPayload = {
      name: categoryForm.name,
      image: categoryForm.image || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
    };

    setIsLoading(true);
    if (editingCategory) {
      await updateCategory({ ...catPayload, id: editingCategory.id });
    } else {
      await addCategory(catPayload);
    }

    await loadAdminData();
    onRefreshData();
    setIsCategoryModalOpen(false);
    setEditingCategory(null);
    setCategoryForm({ name: '', image: '' });
  };

  // Delete handlers
  const handleDeleteProduct = async (id: string) => {
    if (confirm('Are you absolutely sure you want to delete this cute product, bestie? 🥺')) {
      setIsLoading(true);
      await deleteProduct(id);
      await loadAdminData();
      onRefreshData();
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Delete this category? This cannot be undone! 🥺')) {
      setIsLoading(true);
      await deleteCategory(id);
      await loadAdminData();
      onRefreshData();
    }
  };

  const handleUpdateOrderStatus = async (id: string, status: OrderStatus, paymentStatus?: OrderDetails['paymentStatus']) => {
    setIsLoading(true);
    await updateOrderStatus(id, status, paymentStatus);
    await loadAdminData();
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductForm({
      name: p.name,
      price: p.price.toString(),
      salePrice: p.salePrice?.toString() || '',
      category: p.category,
      image: p.image,
      images: p.images || [p.image],
      stock: p.stock,
      description: p.description || '',
      isFeatured: !!p.isFeatured,
      isTrending: !!p.isTrending
    });
    setIsProductModalOpen(true);
  };

  const openEditCategory = (c: Category) => {
    setEditingCategory(c);
    setCategoryForm({
      name: c.name,
      image: c.image
    });
    setIsCategoryModalOpen(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A4A4A]/60 backdrop-blur-md p-2 sm:p-6 overflow-y-auto">
      <div className="relative w-full max-w-6xl bg-white rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row h-[95vh] md:h-[90vh] border border-[#FFDCE8]">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 md:top-6 md:right-6 z-30 p-2 hover:bg-[#FFDCE8] rounded-full transition-colors text-[#E88BA5] bg-white border border-[#FFDCE8] shadow-sm"
          aria-label="Close Admin Panel"
        >
          <X size={20} />
        </button>

        {/* Sidebar */}
        <div className="w-full md:w-64 bg-[#FFF8FA] border-b md:border-b-0 md:border-r border-[#FFDCE8] p-4 sm:p-6 flex flex-col shrink-0">
          <div className="flex items-center justify-between md:block mb-3 md:mb-10">
            <span className="text-xl md:text-2xl font-headline font-bold text-[#E88BA5] flex items-center gap-2">
              Lilyy Admin <Sparkles size={18} className="text-[#F8BBD0]" />
            </span>
            
            {isAuthenticated && (
              <button 
                onClick={handleLogout}
                className="md:hidden p-2 text-[#4A4A4A] hover:text-red-500 transition-colors bg-white border border-[#FFDCE8] rounded-xl shadow-sm mr-10"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            )}
          </div>

          {isAuthenticated && (
            <div className="flex md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-1 md:pb-0 no-scrollbar">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: <TrendingUp size={18} /> },
                { id: 'products', label: 'Products', icon: <ShoppingBag size={18} /> },
                { id: 'categories', label: 'Categories', icon: <Folder size={18} /> },
                { id: 'orders', label: 'Orders', icon: <FileText size={18} /> },
                { id: 'customers', label: 'Customers', icon: <Users size={18} /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 md:gap-3 px-4 py-2.5 md:py-3 rounded-2xl text-[13px] md:text-[14px] font-bold transition-all shrink-0 md:w-full ${activeTab === tab.id ? 'bg-[#E88BA5] text-white shadow-md shadow-[#E88BA5]/20' : 'text-[#4A4A4A]/80 bg-white md:bg-transparent border border-[#FFDCE8]/50 md:border-0 hover:bg-[#FFDCE8]/40 hover:text-[#E88BA5]'}`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          )}

          {isAuthenticated && (
            <button 
              onClick={handleLogout}
              className="hidden md:flex mt-auto items-center justify-center gap-2 w-full border-2 border-[#FFDCE8] hover:bg-red-50 hover:border-red-200 hover:text-red-500 text-[#4A4A4A] py-3 rounded-2xl font-bold transition-all text-sm bg-white"
            >
              <LogOut size={16} /> Logout
            </button>
          )}
        </div>

        {/* Workspace */}
        <div className="flex-1 flex flex-col overflow-y-auto bg-white">
          {!isAuthenticated ? (
            /* Login Form */
            <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
              <div className="w-full max-w-sm space-y-8 bg-[#FFF8FA] p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] border border-[#FFDCE8] shadow-sm text-center">
                <div className="mx-auto w-16 h-16 bg-white border border-[#FFDCE8] rounded-2xl flex items-center justify-center text-[#E88BA5] shadow-sm">
                  <Lock size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-headline font-bold text-[#4A4A4A] mb-1">Welcome back, bestie!</h2>
                  <p className="text-xs text-[#4A4A4A]/60">Enter your credentials to unlock the admin panel</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label htmlFor={usernameId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Username</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A4A4A]/40" size={18} />
                      <input 
                        id={usernameId}
                        required
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="admin"
                        className="w-full bg-white border-2 border-[#FFDCE8] rounded-2xl pl-12 pr-4 py-3.5 text-[14px] focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all outline-none font-medium text-[#4A4A4A]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={passwordId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A4A4A]/40" size={18} />
                      <input 
                        id={passwordId}
                        required
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-white border-2 border-[#FFDCE8] rounded-2xl pl-12 pr-4 py-3.5 text-[14px] focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all outline-none font-medium text-[#4A4A4A]"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">{error}</p>
                  )}

                  <button 
                    type="submit"
                    className="w-full bg-[#E88BA5] hover:bg-[#F8BBD0] text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-[#E88BA5]/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm mt-4"
                  >
                    Enter Dashboard 💖
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* Dashboard View */
            <div className="p-4 sm:p-8 space-y-6 sm:space-y-8 flex-1">
              
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#FFDCE8] pb-6">
                <div>
                  <h1 className="text-3xl font-headline font-bold text-[#4A4A4A] capitalize">{activeTab} Panel</h1>
                  <p className="text-sm text-[#4A4A4A]/60">Manage your business details effortlessly.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={loadAdminData}
                    className="p-3 bg-[#FFF8FA] hover:bg-[#FFDCE8]/50 border border-[#FFDCE8] rounded-2xl text-[#E88BA5] transition-all"
                    title="Refresh Data"
                  >
                    <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
                  </button>

                  {activeTab === 'products' && (
                    <button 
                      onClick={() => {
                        setEditingProduct(null);
                        setProductForm({
                          name: '',
                          price: '',
                          salePrice: '',
                          category: 'Bracelets',
                          image: '',
                          images: [],
                          stock: 10,
                          description: '',
                          isFeatured: false,
                          isTrending: false
                        });
                        setIsProductModalOpen(true);
                      }}
                      className="bg-[#E88BA5] hover:bg-[#F8BBD0] text-white px-5 py-3 rounded-2xl font-bold text-sm shadow-md flex items-center gap-2 hover:scale-105 transition-all"
                    >
                      <Plus size={16} /> Add Product
                    </button>
                  )}

                  {activeTab === 'categories' && (
                    <button 
                      onClick={() => {
                        setEditingCategory(null);
                        setCategoryForm({ name: '', image: '' });
                        setIsCategoryModalOpen(true);
                      }}
                      className="bg-[#E88BA5] hover:bg-[#F8BBD0] text-white px-5 py-3 rounded-2xl font-bold text-sm shadow-md flex items-center gap-2 hover:scale-105 transition-all"
                    >
                      <Plus size={16} /> Add Category
                    </button>
                  )}
                </div>
              </div>

              {/* Loader */}
              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <div className="w-10 h-10 border-4 border-[#FFDCE8] border-t-[#E88BA5] rounded-full animate-spin" />
                </div>
              )}

              {!isLoading && (
                <>
                  {/* Dashboard Tab */}
                  {activeTab === 'dashboard' && (
                    <div className="space-y-8">
                      {/* Grid Statistics */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        {[
                          { title: 'Total Products', value: products.length, icon: <ShoppingBag size={24} />, bg: 'bg-blue-50 border-blue-100 text-blue-500' },
                          { title: 'Total Categories', value: categories.length, icon: <Folder size={24} />, bg: 'bg-purple-50 border-purple-100 text-purple-500' },
                          { title: 'Total Orders', value: orders.length, icon: <FileText size={24} />, bg: 'bg-green-50 border-green-100 text-green-500' },
                          { title: 'Customers Count', value: customers.length, icon: <Users size={24} />, bg: 'bg-pink-50 border-pink-100 text-pink-500' },
                        ].map((stat, idx) => (
                          <div key={idx} className="bg-white p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border border-[#FFDCE8] flex items-center gap-3 sm:gap-4 shadow-sm">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} shrink-0`}>
                              {stat.icon}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-[#4A4A4A]/50 uppercase tracking-wider">{stat.title}</p>
                              <p className="text-2xl font-bold text-[#4A4A4A] mt-0.5">{stat.value}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Recent Orders List */}
                      <div className="bg-[#FFF8FA] p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-[#FFDCE8]">
                        <h2 className="text-xl font-bold text-[#4A4A4A] mb-6 flex items-center gap-2">Recent Orders 💕</h2>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-[#FFDCE8]/60 text-xs font-bold text-[#4A4A4A]/50 uppercase tracking-wider">
                                <th className="pb-4">Order ID</th>
                                <th className="pb-4">Customer</th>
                                <th className="pb-4">Total</th>
                                <th className="pb-4">Status</th>
                                <th className="pb-4">Date</th>
                                <th className="pb-4 text-right">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#FFDCE8]/40">
                              {orders.slice(0, 5).map((order) => (
                                <tr key={order.id} className="text-sm font-medium text-[#4A4A4A]">
                                  <td className="py-4 font-bold text-[#E88BA5]">{order.id}</td>
                                  <td className="py-4">{order.customer.name}</td>
                                  <td className="py-4 font-bold">${order.total.toFixed(2)}</td>
                                  <td className="py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                      order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                                      order.status === 'Cancelled' ? 'bg-gray-100 text-gray-500' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                      {order.status}
                                    </span>
                                  </td>
                                  <td className="py-4 text-xs text-[#4A4A4A]/60">{new Date(order.createdAt).toLocaleDateString()}</td>
                                  <td className="py-4 text-right">
                                    <button 
                                      onClick={() => { setSelectedOrder(order); setActiveTab('orders'); }}
                                      className="p-2 hover:bg-[#FFDCE8] rounded-xl text-[#E88BA5] transition-colors"
                                    >
                                      <Eye size={18} />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Products Management Tab */}
                  {activeTab === 'products' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {products.map((p) => (
                        <div key={p.id} className="bg-[#FFF8FA] rounded-[2rem] p-5 border border-[#FFDCE8] flex flex-col justify-between hover:shadow-md transition-all">
                          <div>
                            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white mb-4 border border-[#FFDCE8]/50 relative">
                              <img src={p.image} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                              <div className="absolute top-3 left-3 flex gap-1">
                                {p.isFeatured && <span className="bg-[#E88BA5] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">Featured</span>}
                                {p.isTrending && <span className="bg-[#F8BBD0] text-[#E88BA5] text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border border-[#E88BA5]/20">Trending</span>}
                              </div>
                            </div>
                            <h3 className="font-bold text-[#4A4A4A] text-base leading-snug line-clamp-1">{p.name}</h3>
                            <p className="text-xs text-[#4A4A4A]/50 font-bold uppercase tracking-wider mt-1">{p.category}</p>
                            <p className="text-sm font-bold text-[#E88BA5] mt-2">
                              ${p.price.toFixed(2)}
                              {p.salePrice && <span className="text-xs line-through text-[#4A4A4A]/40 font-normal ml-2">${p.salePrice.toFixed(2)}</span>}
                            </p>
                            <p className="text-xs font-semibold text-[#4A4A4A]/60 mt-2">Stock: <span className={p.stock < 5 ? 'text-red-500 font-bold' : 'text-green-600 font-bold'}>{p.stock} units</span></p>
                          </div>
                          
                          <div className="flex gap-2 mt-5 pt-4 border-t border-[#FFDCE8]/40">
                            <button 
                              onClick={() => openEditProduct(p)}
                              className="flex-1 bg-white border border-[#FFDCE8] text-[#E88BA5] font-bold text-xs py-2.5 rounded-xl hover:bg-[#FFDCE8]/20 transition-all flex items-center justify-center gap-1.5"
                            >
                              <Edit size={14} /> Edit
                            </button>
                            <button 
                              onClick={() => handleDeleteProduct(p.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-500 border border-red-100 p-2.5 rounded-xl transition-all"
                              aria-label={`Delete ${p.name}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Categories Management Tab */}
                  {activeTab === 'categories' && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {categories.map((c) => (
                        <div key={c.id} className="bg-[#FFF8FA] rounded-[2rem] p-4 border border-[#FFDCE8] flex flex-col items-center text-center">
                          <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border border-[#FFDCE8]/60 bg-white">
                            <img src={c.image} alt={c.name} className="w-full h-full object-cover" />
                          </div>
                          <h4 className="font-bold text-[#4A4A4A] text-sm">{c.name}</h4>
                          <div className="flex gap-2 mt-4 w-full">
                            <button 
                              onClick={() => openEditCategory(c)}
                              className="flex-1 bg-white border border-[#FFDCE8] text-[#E88BA5] font-bold text-xs py-2 rounded-xl hover:bg-[#FFDCE8]/10 transition-all flex items-center justify-center gap-1"
                            >
                              <Edit size={12} /> Edit
                            </button>
                            <button 
                              onClick={() => handleDeleteCategory(c.id)}
                              className="bg-red-50 hover:bg-red-100 text-red-500 p-2 rounded-xl transition-all border border-red-100"
                              aria-label={`Delete category ${c.name}`}
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Order Management Tab */}
                  {activeTab === 'orders' && (
                    <div className="space-y-6">
                      {/* Active Order details highlight */}
                      {selectedOrder && (
                        <div className="bg-[#FFF8FA] p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-[#E88BA5] relative">
                          <button 
                            onClick={() => setSelectedOrder(null)}
                            className="absolute top-6 right-6 p-2 hover:bg-[#FFDCE8] text-[#E88BA5] rounded-full"
                          >
                            <X size={18} />
                          </button>
                          <h2 className="text-xl font-bold text-[#4A4A4A] mb-6 flex items-center gap-2">Order {selectedOrder.id} Detail View</h2>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
                            <div className="space-y-4 text-sm font-medium text-[#4A4A4A]">
                              <h3 className="font-bold text-base border-b border-[#FFDCE8] pb-2 text-[#E88BA5]">Customer Details</h3>
                              <p><span className="text-[#4A4A4A]/50">Name:</span> {selectedOrder.customer.name}</p>
                              <p><span className="text-[#4A4A4A]/50">Email:</span> {selectedOrder.customer.email}</p>
                              <p><span className="text-[#4A4A4A]/50">Phone:</span> {selectedOrder.customer.phone}</p>
                              <p><span className="text-[#4A4A4A]/50">Address:</span> {selectedOrder.customer.address}</p>
                            </div>
                            
                            <div className="space-y-4">
                              <h3 className="font-bold text-base border-b border-[#FFDCE8] pb-2 text-[#E88BA5]">Status Actions</h3>
                              <div className="flex flex-wrap gap-2">
                                {(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'] as OrderStatus[]).map((st) => (
                                  <button
                                    key={st}
                                    onClick={() => handleUpdateOrderStatus(selectedOrder.id, st)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${selectedOrder.status === st ? 'bg-[#E88BA5] text-white shadow-md' : 'bg-white border border-[#FFDCE8] text-[#4A4A4A]/80 hover:bg-[#FFDCE8]/30'}`}
                                  >
                                    {st}
                                  </button>
                                ))}
                              </div>
                              <div className="pt-2">
                                <p className="text-sm font-bold text-[#4A4A4A] mb-2">Payment Status:</p>
                                <div className="flex gap-2">
                                  {['Pending', 'Paid', 'Refunded'].map((pSt) => (
                                    <button
                                      key={pSt}
                                      onClick={() => handleUpdateOrderStatus(selectedOrder.id, selectedOrder.status, pSt as any)}
                                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${selectedOrder.paymentStatus === pSt ? 'bg-green-600 text-white shadow-sm' : 'bg-white border border-[#FFDCE8] text-[#4A4A4A]/70'}`}
                                    >
                                      {pSt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-8 pt-6 border-t border-[#FFDCE8]">
                            <h4 className="font-bold text-sm text-[#4A4A4A] uppercase tracking-wider mb-4">Ordered Products</h4>
                            <div className="space-y-3">
                              {selectedOrder.items.map((it) => (
                                <div key={it.id} className="flex justify-between items-center bg-white p-4 rounded-2xl border border-[#FFDCE8]/50">
                                  <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFF8FA] shrink-0 border border-[#FFDCE8]/40">
                                      <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                      <p className="font-bold text-[#4A4A4A] text-sm line-clamp-1">{it.name}</p>
                                      <p className="text-xs text-[#E88BA5] font-bold">Qty: {it.quantity}</p>
                                    </div>
                                  </div>
                                  <p className="font-bold text-[#4A4A4A]">${(it.price * it.quantity).toFixed(2)}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Orders List */}
                      <div className="bg-[#FFF8FA] p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-[#FFDCE8] overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-[#FFDCE8]/60 text-xs font-bold text-[#4A4A4A]/50 uppercase tracking-wider">
                                <th className="pb-4">ID</th>
                                <th className="pb-4">Customer Name</th>
                                <th className="pb-4">Phone</th>
                                <th className="pb-4">Products</th>
                                <th className="pb-4">Payment</th>
                                <th className="pb-4">Total</th>
                                <th className="pb-4">Status</th>
                                <th className="pb-4 text-right">View</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#FFDCE8]/40">
                              {orders.map((order) => (
                                <tr key={order.id} className="text-sm font-medium text-[#4A4A4A]">
                                  <td className="py-4 font-bold text-[#E88BA5]">{order.id}</td>
                                  <td className="py-4 font-bold">{order.customer.name}</td>
                                  <td className="py-4 text-xs">{order.customer.phone}</td>
                                  <td className="py-4 text-xs text-[#4A4A4A]/70">{order.items.map(i => `${i.name} (${i.quantity})`).join(', ')}</td>
                                  <td className="py-4 text-xs">
                                    <span className={`px-2 py-0.5 rounded font-bold ${order.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                      {order.paymentStatus || 'Pending'}
                                    </span>
                                  </td>
                                  <td className="py-4 font-bold">${order.total.toFixed(2)}</td>
                                  <td className="py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                      order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                                      order.status === 'Cancelled' ? 'bg-gray-100 text-gray-500' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                      {order.status}
                                    </span>
                                  </td>
                                  <td className="py-4 text-right">
                                    <button 
                                      onClick={() => setSelectedOrder(order)}
                                      className="p-2 hover:bg-[#FFDCE8] rounded-xl text-[#E88BA5] transition-colors"
                                    >
                                      <Eye size={18} />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Customers Tab */}
                  {activeTab === 'customers' && (
                    <div className="bg-[#FFF8FA] p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-[#FFDCE8] overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-[#FFDCE8]/60 text-xs font-bold text-[#4A4A4A]/50 uppercase tracking-wider">
                              <th className="pb-4">Name</th>
                              <th className="pb-4">Email</th>
                              <th className="pb-4">Phone</th>
                              <th className="pb-4">Address</th>
                              <th className="pb-4">Joined Date</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#FFDCE8]/40">
                            {customers.map((c) => (
                              <tr key={c.id} className="text-sm font-medium text-[#4A4A4A]">
                                <td className="py-4 font-bold text-[#E88BA5]">{c.name}</td>
                                <td className="py-4">{c.email}</td>
                                <td className="py-4 text-xs">{c.phone}</td>
                                <td className="py-4 text-xs text-[#4A4A4A]/70">{c.address}</td>
                                <td className="py-4 text-xs text-[#4A4A4A]/50">{new Date(c.createdAt).toLocaleDateString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Product Add/Edit Modal */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#4A4A4A]/50 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-white rounded-[1.5rem] sm:rounded-[2.5rem] border border-[#FFDCE8] shadow-xl p-4 sm:p-8 overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setIsProductModalOpen(false)} 
                className="absolute top-6 right-6 p-2 hover:bg-[#FFDCE8] rounded-full text-[#E88BA5]"
              >
                <X size={18} />
              </button>
              <h2 className="text-xl font-bold text-[#4A4A4A] mb-6">{editingProduct ? 'Edit Product' : 'Add New Product'} 🎀</h2>
              
              <form onSubmit={handleProductSubmit} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label htmlFor={productNameId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Product Name</label>
                  <input 
                    id={productNameId}
                    required
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-xl px-4 py-3 text-sm outline-none text-[#4A4A4A] font-medium"
                    placeholder="Candy Floss Choker"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor={productPriceId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Price ($)</label>
                    <input 
                      id={productPriceId}
                      required
                      type="number"
                      step="0.01"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-xl px-4 py-3 text-sm outline-none text-[#4A4A4A] font-medium"
                      placeholder="25.00"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor={productSalePriceId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Sale Price ($)</label>
                    <input 
                      id={productSalePriceId}
                      type="number"
                      step="0.01"
                      value={productForm.salePrice}
                      onChange={(e) => setProductForm({ ...productForm, salePrice: e.target.value })}
                      className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-xl px-4 py-3 text-sm outline-none text-[#4A4A4A] font-medium"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor={productCategoryId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Category</label>
                    <select 
                      id={productCategoryId}
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-xl px-4 py-3 text-sm outline-none text-[#4A4A4A] font-bold"
                    >
                      {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor={productStockId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Stock Qty</label>
                    <input 
                      id={productStockId}
                      required
                      type="number"
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: parseInt(e.target.value) || 0 })}
                      className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-xl px-4 py-3 text-sm outline-none text-[#4A4A4A] font-medium"
                    />
                  </div>
                </div>

                {/* Main Product Image Upload & Compression */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider flex items-center gap-1"><Camera size={14} /> Product Image</label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center justify-center gap-2 bg-[#FFF8FA] border-2 border-dashed border-[#FFDCE8] hover:bg-[#FFDCE8]/20 px-4 py-6 rounded-2xl cursor-pointer flex-1 text-center transition-all">
                      <ImageIcon className="text-[#E88BA5]" size={24} />
                      <span className="text-xs font-bold text-[#E88BA5]">Upload Image</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleImageFileChange(e, false)} 
                        className="hidden" 
                      />
                    </label>
                    {productForm.image && (
                      <div className="w-20 h-20 border border-[#FFDCE8] rounded-2xl overflow-hidden bg-white shrink-0 shadow-sm">
                        <img src={productForm.image} alt="Upload preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Product Gallery Multiple Images Upload */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider flex items-center gap-1"><ImageIcon size={14} /> Product Gallery (Multiple Images)</label>
                  <label className="flex items-center justify-center gap-2 bg-[#FFF8FA] border-2 border-dashed border-[#FFDCE8] hover:bg-[#FFDCE8]/20 px-4 py-4 rounded-xl cursor-pointer text-center transition-all">
                    <Plus className="text-[#E88BA5]" size={16} />
                    <span className="text-xs font-bold text-[#E88BA5]">Add Gallery Images</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      multiple
                      onChange={(e) => handleImageFileChange(e, true)} 
                      className="hidden" 
                    />
                  </label>
                  {productForm.images.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto py-2">
                      {productForm.images.map((img, idx) => (
                        <div key={idx} className="relative w-14 h-14 border border-[#FFDCE8] rounded-xl overflow-hidden shrink-0 group">
                          <img src={img} alt="Gallery" className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => setProductForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                            className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor={productDescId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Description</label>
                  <textarea 
                    id={productDescId}
                    rows={3}
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-xl px-4 py-3 text-sm outline-none text-[#4A4A4A] font-medium resize-none"
                    placeholder="Handmade item details..."
                  />
                </div>

                <div className="flex gap-6 py-2">
                  <label className="flex items-center gap-2.5 text-sm font-bold text-[#4A4A4A] cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={productForm.isFeatured}
                      onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-[#E88BA5] focus:ring-[#FFDCE8] rounded"
                    />
                    Featured Product
                  </label>
                  <label className="flex items-center gap-2.5 text-sm font-bold text-[#4A4A4A] cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={productForm.isTrending}
                      onChange={(e) => setProductForm({ ...productForm, isTrending: e.target.checked })}
                      className="w-4 h-4 text-[#E88BA5] focus:ring-[#FFDCE8] rounded"
                    />
                    Trending Badge
                  </label>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#E88BA5] hover:bg-[#F8BBD0] text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-[#E88BA5]/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm mt-4"
                >
                  Save Product 💖
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Category Add/Edit Modal */}
      <AnimatePresence>
        {isCategoryModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#4A4A4A]/50 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm bg-white rounded-[1.5rem] sm:rounded-[2.5rem] border border-[#FFDCE8] shadow-xl p-5 sm:p-8"
            >
              <button 
                onClick={() => setIsCategoryModalOpen(false)} 
                className="absolute top-6 right-6 p-2 hover:bg-[#FFDCE8] rounded-full text-[#E88BA5]"
              >
                <X size={18} />
              </button>
              <h2 className="text-xl font-bold text-[#4A4A4A] mb-6">{editingCategory ? 'Edit Category' : 'Add New Category'} 🎀</h2>
              
              <form onSubmit={handleCategorySubmit} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label htmlFor={categoryNameId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Category Name</label>
                  <input 
                    id={categoryNameId}
                    required
                    type="text"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                    className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-xl px-4 py-3 text-sm outline-none text-[#4A4A4A] font-medium"
                    placeholder="Chokers"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider flex items-center gap-1"><Camera size={14} /> Category Image</label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center justify-center gap-2 bg-[#FFF8FA] border-2 border-dashed border-[#FFDCE8] hover:bg-[#FFDCE8]/20 px-4 py-5 rounded-2xl cursor-pointer flex-1 text-center transition-all">
                      <ImageIcon className="text-[#E88BA5]" size={20} />
                      <span className="text-xs font-bold text-[#E88BA5]">Upload Image</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleCategoryImageChange} 
                        className="hidden" 
                      />
                    </label>
                    {categoryForm.image && (
                      <div className="w-16 h-16 border border-[#FFDCE8] rounded-2xl overflow-hidden bg-white shrink-0 shadow-sm">
                        <img src={categoryForm.image} alt="Upload preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#E88BA5] hover:bg-[#F8BBD0] text-white py-3.5 rounded-2xl font-bold shadow-lg shadow-[#E88BA5]/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-sm mt-4"
                >
                  Save Category 💖
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
