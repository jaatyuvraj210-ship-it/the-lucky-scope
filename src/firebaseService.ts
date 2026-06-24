import { 
  db, 
  collection, 
  getDocs, 
  addDoc, 
  setDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy 
} from './firebase';
import { Product, Category, OrderDetails, Customer } from './types';

// Initial products fallback from Unsplash
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Strawberry Milkshake Bracelet',
    price: 22.00,
    category: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800'],
    isTrending: true,
    isFeatured: true,
    stock: 5,
    description: 'A sweet pastel pink bracelet reminiscent of fresh strawberry milkshakes! Hand-selected glass beads paired with beautiful heart charms.'
  },
  {
    id: 'p2',
    name: 'Cherry Blossom Necklace',
    price: 35.00,
    salePrice: 29.99,
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'],
    stock: 12,
    description: 'A beautiful gold-plated cherry blossom necklace with elegant enamel petals and a sparkling crystal center.'
  },
  {
    id: 'p3',
    name: 'Starry Sky Phone Charm',
    price: 15.00,
    category: 'Phone Charms',
    image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbb4e?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1631730359585-38a4935cbb4e?auto=format&fit=crop&q=80&w=800'],
    stock: 8,
    description: 'Keep your phone cute with starry celestial charms, glass beads, and glow-in-the-dark stars.'
  },
  {
    id: 'p4',
    name: 'Pearl Daisy Earrings',
    price: 25.00,
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800'],
    stock: 6,
    description: 'Gorgeous baroque pearls shaped into tiny daisy flowers. Extremely elegant and lightweight.'
  },
  {
    id: 'p5',
    name: 'Custom Name Bead Bracelet',
    price: 28.00,
    category: 'Custom Orders',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800'],
    isTrending: true,
    isFeatured: true,
    stock: 10,
    description: 'Spell out your name, initials, or favorite word! Perfect matching bestie bracelets custom-made to your size.'
  },
  {
    id: 'p6',
    name: 'Cloud Nine Gift Set',
    price: 45.00,
    category: 'Gift Sets',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800'],
    stock: 4,
    description: 'A complete custom curation including one necklace, one bracelet, and a matching sticker pack!'
  }
];

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'c1', name: 'Bracelets', image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800' },
  { id: 'c2', name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800' },
  { id: 'c3', name: 'Earrings', image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800' },
  { id: 'c4', name: 'Phone Charms', image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbb4e?auto=format&fit=crop&q=80&w=800' },
  { id: 'c5', name: 'Custom Orders', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800' },
  { id: 'c6', name: 'Gift Sets', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800' },
];

export const INITIAL_ORDERS: OrderDetails[] = [
  {
    id: 'order_101',
    createdAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(), // 4 hours ago
    status: 'Pending',
    paymentStatus: 'Pending',
    total: 50.00,
    customer: {
      name: 'Amelia Rose',
      email: 'amelia@example.com',
      phone: '+1 415 888 9900',
      address: '456 Blossom Lane, San Francisco, CA 94102'
    },
    items: [
      {
        id: 'p1',
        name: 'Strawberry Milkshake Bracelet',
        price: 22.00,
        category: 'Bracelets',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
        stock: 5,
        quantity: 1
      },
      {
        id: 'p5',
        name: 'Custom Name Bead Bracelet',
        price: 28.00,
        category: 'Custom Orders',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
        stock: 10,
        quantity: 1
      }
    ]
  },
  {
    id: 'order_102',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(), // 1 day ago
    status: 'Processing',
    paymentStatus: 'Paid',
    total: 35.00,
    customer: {
      name: 'Leo Mercer',
      email: 'leo.m@example.com',
      phone: '+1 212 555 1234',
      address: '789 Pastel Avenue, Apt 4B, New York, NY 10011'
    },
    items: [
      {
        id: 'p2',
        name: 'Cherry Blossom Necklace',
        price: 35.00,
        category: 'Necklaces',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
        stock: 12,
        quantity: 1
      }
    ]
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust_1',
    name: 'Amelia Rose',
    email: 'amelia@example.com',
    phone: '+1 415 888 9900',
    address: '456 Blossom Lane, San Francisco, CA 94102',
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString()
  },
  {
    id: 'cust_2',
    name: 'Leo Mercer',
    email: 'leo.m@example.com',
    phone: '+1 212 555 1234',
    address: '789 Pastel Avenue, Apt 4B, New York, NY 10011',
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000).toISOString()
  },
  {
    id: 'cust_3',
    name: 'Sarah K.',
    email: 'sarah.k@example.com',
    phone: '+1 310 777 4422',
    address: '12 Dolphin Way, Los Angeles, CA 90210',
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString()
  }
];

// Check and load / sync data with Firestore gracefully
export async function fetchProducts(): Promise<Product[]> {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    if (querySnapshot.empty) {
      // Seed initial data
      for (const prod of INITIAL_PRODUCTS) {
        await setDoc(doc(db, 'products', prod.id), prod);
      }
      return INITIAL_PRODUCTS;
    }
    const list: Product[] = [];
    querySnapshot.forEach((doc) => {
      list.push({ ...doc.data(), id: doc.id } as Product);
    });
    return list;
  } catch (err) {
    console.warn('Firebase connection failed, falling back to LocalStorage/Default', err);
    const cached = localStorage.getItem('cached_products');
    if (cached) return JSON.parse(cached);
    localStorage.setItem('cached_products', JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
}

export async function addProduct(product: Omit<Product, 'id'> & { id?: string }): Promise<Product> {
  const id = product.id || 'prod_' + Math.random().toString(36).substr(2, 9);
  const newProduct = { ...product, id };
  try {
    await setDoc(doc(db, 'products', id), newProduct);
  } catch (err) {
    console.error('Firestore save failed', err);
  }
  // sync local
  const current = await fetchProducts();
  const updated = [...current.filter(p => p.id !== id), newProduct];
  localStorage.setItem('cached_products', JSON.stringify(updated));
  return newProduct;
}

export async function updateProduct(product: Product): Promise<void> {
  try {
    await setDoc(doc(db, 'products', product.id), product);
  } catch (err) {
    console.error('Firestore update failed', err);
  }
  const current = await fetchProducts();
  const updated = current.map(p => p.id === product.id ? product : p);
  localStorage.setItem('cached_products', JSON.stringify(updated));
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', id));
  } catch (err) {
    console.error('Firestore delete failed', err);
  }
  const current = await fetchProducts();
  const updated = current.filter(p => p.id !== id);
  localStorage.setItem('cached_products', JSON.stringify(updated));
}

// Categories fetch/add/update/delete
export async function fetchCategories(): Promise<Category[]> {
  try {
    const querySnapshot = await getDocs(collection(db, 'categories'));
    if (querySnapshot.empty) {
      for (const cat of INITIAL_CATEGORIES) {
        await setDoc(doc(db, 'categories', cat.id), cat);
      }
      return INITIAL_CATEGORIES;
    }
    const list: Category[] = [];
    querySnapshot.forEach((doc) => {
      list.push({ ...doc.data(), id: doc.id } as Category);
    });
    return list;
  } catch (err) {
    console.warn('Firebase fetch categories failed, using fallback', err);
    const cached = localStorage.getItem('cached_categories');
    if (cached) return JSON.parse(cached);
    localStorage.setItem('cached_categories', JSON.stringify(INITIAL_CATEGORIES));
    return INITIAL_CATEGORIES;
  }
}

export async function addCategory(category: Omit<Category, 'id'> & { id?: string }): Promise<Category> {
  const id = category.id || 'cat_' + Math.random().toString(36).substr(2, 9);
  const newCat = { ...category, id };
  try {
    await setDoc(doc(db, 'categories', id), newCat);
  } catch (err) {
    console.error(err);
  }
  const current = await fetchCategories();
  const updated = [...current.filter(c => c.id !== id), newCat];
  localStorage.setItem('cached_categories', JSON.stringify(updated));
  return newCat;
}

export async function updateCategory(category: Category): Promise<void> {
  try {
    await setDoc(doc(db, 'categories', category.id), category);
  } catch (err) {
    console.error(err);
  }
  const current = await fetchCategories();
  const updated = current.map(c => c.id === category.id ? category : c);
  localStorage.setItem('cached_categories', JSON.stringify(updated));
}

export async function deleteCategory(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'categories', id));
  } catch (err) {
    console.error(err);
  }
  const current = await fetchCategories();
  const updated = current.filter(c => c.id !== id);
  localStorage.setItem('cached_categories', JSON.stringify(updated));
}

// Orders fetch/add/update/delete
export async function fetchOrders(): Promise<OrderDetails[]> {
  try {
    const querySnapshot = await getDocs(collection(db, 'orders'));
    if (querySnapshot.empty) {
      for (const ord of INITIAL_ORDERS) {
        await setDoc(doc(db, 'orders', ord.id), ord);
      }
      return INITIAL_ORDERS;
    }
    const list: OrderDetails[] = [];
    querySnapshot.forEach((doc) => {
      list.push({ ...doc.data(), id: doc.id } as OrderDetails);
    });
    // Sort recent first
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (err) {
    console.warn('Firebase fetch orders failed, using fallback', err);
    const cached = localStorage.getItem('cached_orders');
    if (cached) return JSON.parse(cached);
    localStorage.setItem('cached_orders', JSON.stringify(INITIAL_ORDERS));
    return INITIAL_ORDERS;
  }
}

export async function createOrder(order: Omit<OrderDetails, 'id'> & { id?: string }): Promise<OrderDetails> {
  const id = order.id || 'order_' + Math.floor(100000 + Math.random() * 900000);
  const newOrder = { ...order, id };
  try {
    await setDoc(doc(db, 'orders', id), newOrder);
    
    // Auto-create customer if doesn't exist yet
    const customers = await fetchCustomers();
    const existing = customers.find(c => c.email.toLowerCase() === order.customer.email.toLowerCase());
    if (!existing) {
      await addCustomer({
        name: order.customer.name,
        email: order.customer.email,
        phone: order.customer.phone,
        address: order.customer.address
      });
    }
  } catch (err) {
    console.error('Firestore create order failed', err);
  }
  const current = await fetchOrders();
  const updated = [newOrder, ...current.filter(o => o.id !== id)];
  localStorage.setItem('cached_orders', JSON.stringify(updated));
  return newOrder;
}

export async function updateOrderStatus(id: string, status: OrderDetails['status'], paymentStatus?: OrderDetails['paymentStatus']): Promise<void> {
  try {
    const up: Partial<OrderDetails> = { status };
    if (paymentStatus) up.paymentStatus = paymentStatus;
    await updateDoc(doc(db, 'orders', id), up);
  } catch (err) {
    console.error(err);
  }
  const current = await fetchOrders();
  const updated = current.map(o => {
    if (o.id === id) {
      return { ...o, status, ...(paymentStatus ? { paymentStatus } : {}) };
    }
    return o;
  });
  localStorage.setItem('cached_orders', JSON.stringify(updated));
}

// Customers fetch/add
export async function fetchCustomers(): Promise<Customer[]> {
  try {
    const querySnapshot = await getDocs(collection(db, 'customers'));
    if (querySnapshot.empty) {
      for (const cust of INITIAL_CUSTOMERS) {
        await setDoc(doc(db, 'customers', cust.id), cust);
      }
      return INITIAL_CUSTOMERS;
    }
    const list: Customer[] = [];
    querySnapshot.forEach((doc) => {
      list.push({ ...doc.data(), id: doc.id } as Customer);
    });
    return list;
  } catch (err) {
    console.warn('Firebase fetch customers failed, using fallback', err);
    const cached = localStorage.getItem('cached_customers');
    if (cached) return JSON.parse(cached);
    localStorage.setItem('cached_customers', JSON.stringify(INITIAL_CUSTOMERS));
    return INITIAL_CUSTOMERS;
  }
}

export async function addCustomer(customer: Omit<Customer, 'id' | 'createdAt'>): Promise<Customer> {
  const id = 'cust_' + Math.random().toString(36).substr(2, 9);
  const newCustomer = { 
    ...customer, 
    id, 
    createdAt: new Date().toISOString() 
  };
  try {
    await setDoc(doc(db, 'customers', id), newCustomer);
  } catch (err) {
    console.error(err);
  }
  const current = await fetchCustomers();
  const updated = [...current, newCustomer];
  localStorage.setItem('cached_customers', JSON.stringify(updated));
  return newCustomer;
}
