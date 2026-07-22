import type {
  Brand,
  Collection,
  Order,
  OrderStatus,
  Product,
  ProductCategory,
  Gender,
  Review,
  SupportTicket,
  Testimonial,
  Vendor,
} from "@/types";

type BrandRow = {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  cover: string | null;
  description: string | null;
  featured: boolean;
};

type CollectionRow = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  product_count: number;
};

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  brand_id: string | null;
  description: string | null;
  price: number | string;
  compare_at_price: number | string | null;
  category: ProductCategory;
  gender: Gender;
  rating: number | string;
  review_count: number;
  tags: string[] | null;
  is_new: boolean;
  is_best_seller: boolean;
  is_on_sale: boolean;
  created_at: string;
  brands?: { id: string; name: string } | { id: string; name: string }[] | null;
  product_images?: { url: string; sort_order: number }[] | null;
  product_variants?: {
    id: string;
    size: string;
    color: string;
    color_hex: string;
    stock: number;
    sku: string;
  }[] | null;
  product_collections?: { collection_id: string }[] | null;
};

export function mapBrand(row: BrandRow): Brand {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    logo: row.logo ?? "",
    cover: row.cover ?? "",
    description: row.description ?? "",
    featured: row.featured,
  };
}

export function mapCollection(row: CollectionRow): Collection {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    image: row.image ?? "",
    productCount: row.product_count,
  };
}

export function mapProduct(row: ProductRow): Product {
  const brand = Array.isArray(row.brands) ? row.brands[0] : row.brands;
  const images = [...(row.product_images ?? [])]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((image) => image.url);

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    brandId: row.brand_id ?? brand?.id ?? "",
    brandName: brand?.name ?? "Trendy Closet",
    description: row.description ?? "",
    price: Number(row.price),
    compareAtPrice: row.compare_at_price ? Number(row.compare_at_price) : undefined,
    images,
    category: row.category,
    gender: row.gender,
    collectionIds: (row.product_collections ?? []).map((item) => item.collection_id),
    rating: Number(row.rating),
    reviewCount: row.review_count,
    tags: row.tags ?? [],
    isNew: row.is_new,
    isBestSeller: row.is_best_seller,
    isOnSale: row.is_on_sale,
    variants: (row.product_variants ?? []).map((variant) => ({
      id: variant.id,
      size: variant.size,
      color: variant.color,
      colorHex: variant.color_hex,
      stock: variant.stock,
      sku: variant.sku,
    })),
    createdAt: row.created_at,
  };
}

export function mapReview(row: {
  id: string;
  product_id: string;
  user_name: string;
  avatar: string | null;
  rating: number;
  title: string | null;
  body: string | null;
  created_at: string;
  verified: boolean;
}): Review {
  return {
    id: row.id,
    productId: row.product_id,
    userName: row.user_name,
    avatar: row.avatar ?? "",
    rating: row.rating,
    title: row.title ?? "",
    body: row.body ?? "",
    createdAt: row.created_at,
    verified: row.verified,
  };
}

export function mapVendor(row: {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  verified: boolean;
  rating: number | string;
  product_count: number;
  location: string | null;
}): Vendor {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    logo: row.logo ?? "",
    verified: row.verified,
    rating: Number(row.rating),
    productCount: row.product_count,
    location: row.location ?? "",
  };
}

export function mapTicket(row: {
  id: string;
  subject: string;
  status: SupportTicket["status"];
  priority: SupportTicket["priority"];
  created_at: string;
  last_update: string;
}): SupportTicket {
  return {
    id: row.id,
    subject: row.subject,
    status: row.status,
    priority: row.priority,
    createdAt: row.created_at,
    lastUpdate: row.last_update,
  };
}

export function mapTestimonial(row: {
  id: string;
  name: string;
  role: string | null;
  avatar: string | null;
  quote: string;
  rating: number;
}): Testimonial {
  return {
    id: row.id,
    name: row.name,
    role: row.role ?? "",
    avatar: row.avatar ?? "",
    quote: row.quote,
    rating: row.rating,
  };
}

export function mapOrder(row: {
  id: string;
  order_number: string;
  status: OrderStatus;
  subtotal: number | string;
  shipping: number | string;
  discount: number | string;
  total: number | string;
  created_at: string;
  estimated_delivery: string | null;
  order_items?: {
    product_id: string | null;
    product_name: string;
    image: string | null;
    variant_label: string | null;
    quantity: number;
    price: number | string;
  }[] | null;
  order_tracking?: {
    status: OrderStatus;
    label: string;
    done: boolean;
    tracked_at: string;
  }[] | null;
}): Order {
  return {
    id: row.id,
    orderNumber: row.order_number,
    status: row.status,
    items: (row.order_items ?? []).map((item) => ({
      productId: item.product_id ?? "",
      productName: item.product_name,
      image: item.image ?? "",
      variantLabel: item.variant_label ?? "",
      quantity: item.quantity,
      price: Number(item.price),
    })),
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    discount: Number(row.discount),
    total: Number(row.total),
    createdAt: row.created_at,
    estimatedDelivery: row.estimated_delivery ?? row.created_at,
    tracking: [...(row.order_tracking ?? [])]
      .sort((a, b) => +new Date(a.tracked_at) - +new Date(b.tracked_at))
      .map((stage) => ({
        status: stage.status,
        label: stage.label,
        date: stage.tracked_at,
        done: stage.done,
      })),
  };
}
