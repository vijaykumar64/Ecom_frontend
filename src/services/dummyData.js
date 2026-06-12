// Dummy data used when the real API is unavailable (development / demo mode)

export const dummyProducts = [
  {
    _id: '1',
    name: 'Premium Wireless Headphones',
    price: 129.99,
    originalPrice: 179.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    rating: 4.5,
    reviews: 128,
    stock: 25,
    description:
      'Experience crystal-clear audio with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and ultra-comfortable ear cushions.',
    featured: true,
    trending: true,
  },
  {
    _id: '2',
    name: 'Smart Watch Pro',
    price: 249.99,
    originalPrice: 299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    rating: 4.7,
    reviews: 256,
    stock: 15,
    description:
      'Stay connected with our advanced smartwatch. Track fitness metrics, receive notifications, and enjoy a stunning AMOLED display that lasts up to 7 days.',
    featured: true,
    trending: true,
  },
  {
    _id: '3',
    name: 'Leather Crossbody Bag',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
    rating: 4.3,
    reviews: 89,
    stock: 40,
    description:
      'Handcrafted genuine leather crossbody bag with multiple compartments. Perfect for everyday use, featuring adjustable strap and gold-tone hardware.',
    featured: true,
    trending: false,
  },
  {
    _id: '4',
    name: 'Running Sneakers',
    price: 74.99,
    originalPrice: 99.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    rating: 4.6,
    reviews: 312,
    stock: 60,
    description:
      'Lightweight and responsive running shoes with advanced cushioning technology. Breathable mesh upper keeps feet cool during intense workouts.',
    featured: false,
    trending: true,
  },
  {
    _id: '5',
    name: 'Mechanical Keyboard',
    price: 159.99,
    originalPrice: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400',
    rating: 4.8,
    reviews: 445,
    stock: 30,
    description:
      'Professional mechanical keyboard with RGB backlighting and tactile switches. Perfect for gaming and productivity with N-key rollover support.',
    featured: true,
    trending: true,
  },
  {
    _id: '6',
    name: 'Yoga Mat Premium',
    price: 49.99,
    originalPrice: 69.99,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400',
    rating: 4.4,
    reviews: 178,
    stock: 50,
    description:
      'Extra-thick non-slip yoga mat made from eco-friendly TPE material. Ideal for yoga, pilates, and floor exercises with alignment lines.',
    featured: false,
    trending: false,
  },
  {
    _id: '7',
    name: 'Coffee Maker Deluxe',
    price: 199.99,
    originalPrice: 249.99,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    rating: 4.5,
    reviews: 203,
    stock: 20,
    description:
      'Brew barista-quality coffee at home with our programmable coffee maker. Features built-in grinder, thermal carafe, and customizable brew strength.',
    featured: true,
    trending: false,
  },
  {
    _id: '8',
    name: 'Casual Denim Jacket',
    price: 64.99,
    originalPrice: 84.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400',
    rating: 4.2,
    reviews: 95,
    stock: 35,
    description:
      'Classic denim jacket with a modern slim fit. Featuring brass button closures, chest pockets, and a comfortable stretch fabric blend.',
    featured: false,
    trending: true,
  },
];

export const dummyCategories = ['All', 'Electronics', 'Fashion', 'Sports', 'Home'];

export const dummyOrders = [
  {
    _id: 'ORD-2024-001',
    date: '2024-01-15',
    status: 'Delivered',
    items: [
      { name: 'Premium Wireless Headphones', quantity: 1, price: 129.99 },
      { name: 'Smart Watch Pro', quantity: 1, price: 249.99 },
    ],
    total: 379.98,
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    _id: 'ORD-2024-002',
    date: '2024-02-20',
    status: 'Shipped',
    items: [{ name: 'Running Sneakers', quantity: 2, price: 149.98 }],
    total: 149.98,
    shippingAddress: '456 Oak Ave, Los Angeles, CA 90001',
  },
  {
    _id: 'ORD-2024-003',
    date: '2024-03-05',
    status: 'Processing',
    items: [
      { name: 'Mechanical Keyboard', quantity: 1, price: 159.99 },
      { name: 'Coffee Maker Deluxe', quantity: 1, price: 199.99 },
    ],
    total: 359.98,
    shippingAddress: '789 Pine Rd, Chicago, IL 60601',
  },
];

export const dummyUser = {
  _id: 'user1',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1 555-0100',
  address: '123 Main St, New York, NY 10001',
  role: 'user',
  token: 'dummy-jwt-token',
};

export const dummyAdminUser = {
  _id: 'admin1',
  name: 'Admin User',
  email: 'admin@example.com',
  phone: '+1 555-0200',
  address: '1 Admin Plaza, San Francisco, CA 94102',
  role: 'admin',
  token: 'dummy-admin-jwt-token',
};

export const dummyStats = {
  totalUsers: 1248,
  totalProducts: 486,
  totalOrders: 3621,
  revenue: 284750,
};
