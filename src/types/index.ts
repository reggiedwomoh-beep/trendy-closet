export type Gender = "men" | "women" | "unisex";

export type ProductCategory =
  | "clothing"
  | "streetwear"
  | "luxury"
  | "shoes"
  | "bags"
  | "accessories"
  | "beauty";

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  cover: string;
  description: string;
  featured: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  colorHex: string;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brandId: string;
  brandName: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: ProductCategory;
  gender: Gender;
  collectionIds: string[];
  rating: number;
  reviewCount: number;
  tags: string[];
  isNew: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  variants: ProductVariant[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  avatar: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  savedForLater?: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  country: string;
  isDefault: boolean;
}

export type OrderStatus =
  | "received"
  | "processing"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  productId: string;
  productName: string;
  image: string;
  variantLabel: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  createdAt: string;
  estimatedDelivery: string;
  tracking: { status: OrderStatus; label: string; date: string; done: boolean }[];
}

export interface Vendor {
  id: string;
  name: string;
  slug: string;
  logo: string;
  verified: boolean;
  rating: number;
  productCount: number;
  location: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  status: "open" | "pending" | "resolved";
  priority: "low" | "medium" | "high";
  createdAt: string;
  lastUpdate: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}
