import { createClient as createBrowserClient } from "@/lib/supabase/client";
import { createPublicClient } from "@/lib/supabase/public";
import {
  mapBrand,
  mapCollection,
  mapOrder,
  mapProduct,
  mapReview,
  mapTicket,
  mapTestimonial,
  mapVendor,
} from "@/lib/data/mappers";
import type { Product } from "@/types";

const productSelect = `
  id, name, slug, brand_id, description, price, compare_at_price, category, gender,
  rating, review_count, tags, is_new, is_best_seller, is_on_sale, created_at,
  brands ( id, name ),
  product_images ( url, sort_order ),
  product_variants ( id, size, color, color_hex, stock, sku ),
  product_collections ( collection_id )
`;

const orderSelect = `
  id, order_number, status, subtotal, shipping, discount, total, created_at, estimated_delivery,
  order_items ( product_id, product_name, image, variant_label, quantity, price ),
  order_tracking ( status, label, done, tracked_at )
`;

function getServerDb() {
  return createPublicClient();
}

export async function getBrands() {
  const supabase = getServerDb();
  const { data, error } = await supabase.from("brands").select("*").order("name");
  if (error) throw error;
  return (data ?? []).map(mapBrand);
}

export async function getCollections() {
  const supabase = getServerDb();
  const { data, error } = await supabase.from("collections").select("*").order("name");
  if (error) throw error;
  return (data ?? []).map(mapCollection);
}

export async function getProducts(): Promise<Product[]> {
  const supabase = getServerDb();
  const { data, error } = await supabase
    .from("products")
    .select(productSelect)
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

export async function getProductBySlug(slug: string) {
  const supabase = getServerDb();
  const { data, error } = await supabase
    .from("products")
    .select(productSelect)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error) throw error;
  return data ? mapProduct(data) : null;
}

export async function getRelatedProducts(product: Product, limit = 4) {
  const products = await getProducts();
  return products
    .filter(
      (item) =>
        item.id !== product.id &&
        (item.category === product.category ||
          item.collectionIds.some((id) => product.collectionIds.includes(id)))
    )
    .slice(0, limit);
}

export async function getReviewsForProduct(productId: string) {
  const supabase = getServerDb();
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapReview);
}

export async function getVendors() {
  const supabase = getServerDb();
  const { data, error } = await supabase.from("vendors").select("*").order("name");
  if (error) throw error;
  return (data ?? []).map(mapVendor);
}

export async function getOrders(limit = 25) {
  const supabase = getServerDb();
  const { data, error } = await supabase
    .from("orders")
    .select(orderSelect)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map(mapOrder);
}

export async function getSupportTickets() {
  const supabase = getServerDb();
  const { data, error } = await supabase
    .from("tickets")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapTicket);
}

export async function getTestimonials() {
  const supabase = getServerDb();
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapTestimonial);
}

export async function getReferralStats() {
  const supabase = getServerDb();
  const { data, error } = await supabase.from("referrals").select("*").limit(1).maybeSingle();
  if (error) throw error;
  if (!data) {
    return { code: "TRENDY-WELCOME", invited: 0, converted: 0, earnings: 0, points: 0 };
  }
  return {
    code: data.code as string,
    invited: data.invited as number,
    converted: data.converted as number,
    earnings: Number(data.earnings),
    points: data.points as number,
  };
}

export async function getLoyaltyTiers() {
  const supabase = getServerDb();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "loyalty_tiers")
    .maybeSingle();
  if (error) throw error;
  const value = data?.value as
    | { name: string; points: number; perks: string[] }[]
    | undefined;
  return (
    value ?? [
      { name: "Member", points: 0, perks: ["Birthday voucher", "Early sale access"] },
      { name: "Insider", points: 1000, perks: ["Free shipping", "Exclusive drops"] },
      { name: "VIP", points: 3000, perks: ["Priority support", "Private previews"] },
      { name: "Icon", points: 7000, perks: ["Personal stylist", "Invite-only events"] },
    ]
  );
}

/** Browser-side catalog fetch for interactive shop/cart widgets */
export async function fetchProductsClient(): Promise<Product[]> {
  const supabase = createBrowserClient();
  const { data, error } = await supabase
    .from("products")
    .select(productSelect)
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

export async function fetchBrandsClient() {
  const supabase = createBrowserClient();
  const { data, error } = await supabase.from("brands").select("*").order("name");
  if (error) throw error;
  return (data ?? []).map(mapBrand);
}

export async function fetchCollectionsClient() {
  const supabase = createBrowserClient();
  const { data, error } = await supabase.from("collections").select("*").order("name");
  if (error) throw error;
  return (data ?? []).map(mapCollection);
}

export async function fetchProductByIdClient(id: string) {
  const supabase = createBrowserClient();
  const { data, error } = await supabase
    .from("products")
    .select(productSelect)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapProduct(data) : null;
}
