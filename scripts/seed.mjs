import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
import { resolve } from "path";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env.local");
  const raw = readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf("=");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnv();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const brandSeed = [
  ["NOIR Atelier", "noir-atelier", "Minimal luxury essentials crafted for the modern wardrobe.", true, "photo-1441986300917-64674bd600d8", "photo-1469334031218-e382a71b716b"],
  ["Accra Street Lab", "accra-street-lab", "West African streetwear with global attitude.", true, "photo-1558769132-cb1aea458c5e", "photo-1523398002811-999ca8dec234"],
  ["Lumière Gold", "lumiere-gold", "Eveningwear and statement pieces with golden detail.", true, "photo-1490481651871-ab68de25d43d", "photo-1483985988355-763728e1935b"],
  ["Thread & Form", "thread-and-form", "Architectural tailoring for business and beyond.", true, "photo-1556905055-8f358a7a47a2", "photo-1558171813-4c088753af8f"],
  ["Velvet Route", "velvet-route", "Soft luxury fabrics and elevated everyday pieces.", false, "photo-1515886657613-9f3515b0c78f", "photo-1509631179647-0177331693ae"],
  ["Kente Modern", "kente-modern", "Heritage patterns reimagined for contemporary style.", true, "photo-1594938298603-c8148c4dae35", "photo-1509631179647-0177331693ae"],
  ["Sole Theory", "sole-theory", "Premium footwear engineered for city movement.", true, "photo-1542291026-7eec264c27ff", "photo-1549298916-b41d501d3772"],
  ["Maison Carry", "maison-carry", "Handbags and leather goods with quiet luxury finish.", false, "photo-1584917865442-de89df76afd3", "photo-1590874103328-eac38a683ce7"],
  ["Aura Beauty", "aura-beauty", "Clean beauty essentials for luminous skin.", false, "photo-1596462502278-27bfdc403348", "photo-1522335789203-aabd1fc54bc0"],
  ["Orbit Access", "orbit-access", "Jewelry and accessories that complete every look.", true, "photo-1523275335684-37898b6baf30", "photo-1611652022419-a9419f74343d"],
];

const collectionSeed = [
  ["Streetwear", "streetwear", "Bold silhouettes and urban essentials with edge.", "photo-1523398002811-999ca8dec234", 18],
  ["Luxury Collection", "luxury-collection", "Refined pieces for evenings and elevated moments.", "photo-1469334031218-e382a71b716b", 14],
  ["Summer Collection", "summer-collection", "Light fabrics and sun-ready fashion for warm climates.", "photo-1515886657613-9f3515b0c78f", 16],
  ["Business Casual", "business-casual", "Polished looks that move from desk to dinner.", "photo-1507679799987-c73779587ccf", 12],
  ["Women's Essentials", "womens-essentials", "Wardrobe foundations every modern woman needs.", "photo-1483985988355-763728e1935b", 20],
  ["Men's Premium", "mens-premium", "Tailored sharpness and contemporary menswear.", "photo-1617137968427-85924c800a22", 15],
];

const vendorSeed = [
  ["House of Ama", "house-of-ama", true, 4.9, 42, "Accra, Ghana", "photo-1441986300917-64674bd600d8"],
  ["Lagos Loom", "lagos-loom", true, 4.7, 35, "Lagos, Nigeria", "photo-1558769132-cb1aea458c5e"],
  ["Sahel Style Co.", "sahel-style-co", true, 4.6, 28, "Kumasi, Ghana", "photo-1490481651871-ab68de25d43d"],
  ["Coastal Thread", "coastal-thread", false, 4.4, 19, "Cape Coast, Ghana", "photo-1556905055-8f358a7a47a2"],
  ["Metropolis Mens", "metropolis-mens", true, 4.8, 31, "Tema, Ghana", "photo-1507679799987-c73779587ccf"],
  ["Glow Rituals", "glow-rituals", true, 4.5, 22, "Accra, Ghana", "photo-1596462502278-27bfdc403348"],
  ["Sole & Stride", "sole-and-stride", true, 4.7, 26, "Takoradi, Ghana", "photo-1542291026-7eec264c27ff"],
  ["Bag Atelier GH", "bag-atelier-gh", false, 4.3, 17, "Accra, Ghana", "photo-1584917865442-de89df76afd3"],
  ["Orbit Jewels", "orbit-jewels", true, 4.9, 24, "London / Accra", "photo-1611652022419-a9419f74343d"],
  ["Nova Boutique", "nova-boutique", true, 4.6, 38, "East Legon, Accra", "photo-1515886657613-9f3515b0c78f"],
];

const images = [
  "photo-1515886657613-9f3515b0c78f",
  "photo-1483985988355-763728e1935b",
  "photo-1469334031218-e382a71b716b",
  "photo-1529139574466-a303027c1d8b",
  "photo-1509631179647-0177331693ae",
  "photo-1552374196-1ab2a1c593e8",
  "photo-1617137968427-85924c800a22",
  "photo-1523398002811-999ca8dec234",
  "photo-1544441893-675973e31985",
  "photo-1434389677669-e08b4cac3105",
  "photo-1549298916-b41d501d3772",
  "photo-1542291026-7eec264c27ff",
  "photo-1584917865442-de89df76afd3",
  "photo-1590874103328-eac38a683ce7",
  "photo-1611652022419-a9419f74343d",
  "photo-1596462502278-27bfdc403348",
  "photo-1558171813-4c088753af8f",
  "photo-1490481651871-ab68de25d43d",
  "photo-1507679799987-c73779587ccf",
  "photo-1487222477894-8943e31ef7b2",
];

const productNames = [
  ["Silk Column Dress", "women", "luxury", ["streetwear", "luxury-collection"], 890],
  ["Oversized Cargo Jacket", "unisex", "streetwear", ["streetwear"], 520],
  ["Linen Resort Shirt", "men", "clothing", ["summer-collection", "mens-premium"], 280],
  ["Tailored Wool Blazer", "men", "clothing", ["business-casual", "mens-premium"], 740],
  ["Pleated Midi Skirt", "women", "clothing", ["womens-essentials", "summer-collection"], 320],
  ["Gold Chain Mini Bag", "women", "bags", ["luxury-collection"], 450],
  ["City Runner Sneakers", "unisex", "shoes", ["streetwear"], 390],
  ["Cashmere Crew Knit", "unisex", "luxury", ["luxury-collection", "mens-premium"], 680],
  ["Structured Tote", "women", "bags", ["womens-essentials", "business-casual"], 410],
  ["Satin Slip Dress", "women", "luxury", ["luxury-collection", "summer-collection"], 560],
  ["Relaxed Denim Set", "women", "streetwear", ["streetwear", "womens-essentials"], 340],
  ["Heritage Print Shirt", "men", "clothing", ["mens-premium"], 260],
  ["Sculpted Leather Loafers", "men", "shoes", ["business-casual", "mens-premium"], 480],
  ["Pearl Drop Earrings", "women", "accessories", ["luxury-collection"], 180],
  ["Matte Lip Serum", "women", "beauty", ["womens-essentials"], 95],
  ["Tech Fleece Hoodie", "unisex", "streetwear", ["streetwear"], 310],
  ["Wide-Leg Trousers", "women", "clothing", ["business-casual", "womens-essentials"], 360],
  ["Monogram Crossbody", "unisex", "bags", ["streetwear", "luxury-collection"], 390],
  ["Evening Sequin Top", "women", "luxury", ["luxury-collection"], 420],
  ["Oxford Dress Shirt", "men", "clothing", ["business-casual", "mens-premium"], 220],
  ["Suede Ankle Boots", "women", "shoes", ["womens-essentials"], 510],
  ["Minimalist Watch", "unisex", "accessories", ["business-casual", "mens-premium"], 640],
  ["Glow Essence Serum", "women", "beauty", ["womens-essentials"], 145],
  ["Cropped Bomber", "unisex", "streetwear", ["streetwear"], 380],
  ["Belted Wrap Coat", "women", "luxury", ["luxury-collection", "womens-essentials"], 920],
  ["Performance Chinos", "men", "clothing", ["business-casual", "mens-premium"], 290],
  ["Ruched Bodycon Dress", "women", "clothing", ["womens-essentials"], 270],
  ["Canvas High-Tops", "unisex", "shoes", ["streetwear", "summer-collection"], 250],
  ["Crystal Clutch", "women", "bags", ["luxury-collection"], 360],
  ["Luxe Track Pants", "unisex", "streetwear", ["streetwear"], 280],
  ["Silk Scarf", "women", "accessories", ["luxury-collection", "summer-collection"], 160],
  ["Double-Breasted Suit", "men", "luxury", ["business-casual", "mens-premium"], 1200],
  ["Knit Polo", "men", "clothing", ["summer-collection", "mens-premium"], 210],
  ["Flared Jeans", "women", "clothing", ["womens-essentials"], 240],
  ["Platform Sandals", "women", "shoes", ["summer-collection"], 320],
  ["Sculptural Ring Set", "women", "accessories", ["luxury-collection"], 190],
  ["Hydra Face Cream", "unisex", "beauty", ["womens-essentials"], 120],
  ["Utility Vest", "unisex", "streetwear", ["streetwear"], 300],
  ["Bias-Cut Gown", "women", "luxury", ["luxury-collection"], 1100],
  ["Merino Base Layer", "men", "clothing", ["mens-premium"], 230],
  ["Quilted Shoulder Bag", "women", "bags", ["womens-essentials"], 440],
  ["Chunky Dad Sneakers", "unisex", "shoes", ["streetwear"], 360],
  ["Velvet Evening Blazer", "women", "luxury", ["luxury-collection"], 780],
  ["Relaxed Linen Pants", "men", "clothing", ["summer-collection", "mens-premium"], 270],
  ["Statement Sunglasses", "unisex", "accessories", ["summer-collection"], 210],
  ["Body Oil Elixir", "women", "beauty", ["summer-collection", "womens-essentials"], 110],
  ["Graphic Tee Pack", "unisex", "streetwear", ["streetwear"], 180],
  ["Pencil Skirt Suit", "women", "clothing", ["business-casual", "womens-essentials"], 690],
  ["Derby Dress Shoes", "men", "shoes", ["business-casual", "mens-premium"], 520],
  ["Woven Mini Bucket", "women", "bags", ["summer-collection"], 330],
];

const colors = [
  { name: "Black", hex: "#111111" },
  { name: "Ivory", hex: "#F5F0E8" },
  { name: "Gold", hex: "#C89B3C" },
];

const sizesByCategory = {
  clothing: ["XS", "S", "M", "L", "XL"],
  streetwear: ["S", "M", "L", "XL", "XXL"],
  luxury: ["XS", "S", "M", "L"],
  shoes: ["36", "37", "38", "39", "40"],
  bags: ["One Size"],
  accessories: ["One Size"],
  beauty: ["One Size"],
};

function img(id, w = 900, h = 1200) {
  return `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop`;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function assertOk(label, result) {
  if (result.error) {
    console.error(`Failed: ${label}`, result.error);
    throw result.error;
  }
  return result.data;
}

async function main() {
  console.log("Seeding Trendy Closet…");

  const brands = await assertOk(
    "brands",
    await supabase
      .from("brands")
      .insert(
        brandSeed.map(([name, slug, description, featured, logo, cover]) => ({
          name,
          slug,
          description,
          featured,
          logo: img(logo, 200, 200),
          cover: img(cover, 1200, 800),
        }))
      )
      .select()
  );

  const collections = await assertOk(
    "collections",
    await supabase
      .from("collections")
      .insert(
        collectionSeed.map(([name, slug, description, image, product_count]) => ({
          name,
          slug,
          description,
          image: img(image, 1400, 1800),
          product_count,
        }))
      )
      .select()
  );

  const vendors = await assertOk(
    "vendors",
    await supabase
      .from("vendors")
      .insert(
        vendorSeed.map(([name, slug, verified, rating, product_count, location, logo]) => ({
          name,
          slug,
          verified,
          rating,
          product_count,
          location,
          logo: img(logo, 200, 200),
        }))
      )
      .select()
  );

  const collectionBySlug = Object.fromEntries(collections.map((c) => [c.slug, c.id]));
  const productsPayload = productNames.map((entry, index) => {
    const [name, gender, category, collectionSlugs, price] = entry;
    const brand = brands[index % brands.length];
    const vendor = vendors[index % vendors.length];
    const is_on_sale = index % 5 === 0;
    return {
      name,
      slug: slugify(name),
      brand_id: brand.id,
      vendor_id: vendor.id,
      description: `${name} by ${brand.name}. A premium ${category} piece designed for modern lifestyles.`,
      price,
      compare_at_price: is_on_sale ? Math.round(price * 1.25) : null,
      category,
      gender,
      rating: Number((3.8 + ((index * 17) % 12) / 10).toFixed(1)),
      review_count: 8 + ((index * 13) % 90),
      tags: [category, gender, brand.slug],
      is_new: index < 12 || index % 7 === 0,
      is_best_seller: index % 4 === 0 || index % 9 === 0,
      is_on_sale,
      is_active: true,
      created_at: new Date(Date.UTC(2026, 5, 1 + (index % 28))).toISOString(),
      _collections: collectionSlugs,
      _index: index,
    };
  });

  const products = await assertOk(
    "products",
    await supabase
      .from("products")
      .insert(
        productsPayload.map(({ _collections, _index, ...row }) => row)
      )
      .select()
  );

  const productImages = [];
  const productVariants = [];
  const productCollections = [];
  const inventory = [];

  products.forEach((product, index) => {
    const meta = productsPayload[index];
    for (let i = 0; i < 3; i++) {
      productImages.push({
        product_id: product.id,
        url: img(images[(index + i * 3) % images.length]),
        sort_order: i,
      });
    }
    for (const slug of meta._collections) {
      const collectionId = collectionBySlug[slug];
      if (collectionId) {
        productCollections.push({ product_id: product.id, collection_id: collectionId });
      }
    }
    const sizes = sizesByCategory[product.category] || ["M"];
    const selectedColors = product.category === "beauty" ? colors.slice(0, 1) : colors;
    for (const color of selectedColors) {
      for (const size of sizes) {
        const sku = `${product.slug}-${color.name}-${size}`.toUpperCase().replace(/\s+/g, "-");
        productVariants.push({
          product_id: product.id,
          size,
          color: color.name,
          color_hex: color.hex,
          stock: ((index * 3 + size.length + color.name.length) % 12) + 1,
          sku: `${sku}-${index}`,
        });
      }
    }
  });

  await assertOk("product_images", await supabase.from("product_images").insert(productImages));
  const variants = await assertOk(
    "product_variants",
    await supabase.from("product_variants").insert(productVariants).select()
  );
  await assertOk(
    "product_collections",
    await supabase.from("product_collections").insert(productCollections)
  );
  await assertOk(
    "inventory",
    await supabase.from("inventory").insert(
      variants.map((variant) => ({
        variant_id: variant.id,
        quantity: variant.stock,
        reserved: 0,
      }))
    )
  );

  const reviewNames = [
    "Ama Boateng", "Kwame Mensah", "Efua Darko", "Jason Cole", "Nana Adjei",
    "Sofia Mensima", "Ibrahim Yakubu", "Chloe Addo", "Michael Owusu", "Abena Serwah",
    "Daniel Kofi", "Yaa Frema", "Patrick Asante", "Lydia Nkrumah", "Samuel Tetteh",
    "Akosua Pomaa", "Eric Boateng", "Mariam Fuseini", "Kojo Amankwah", "Rita Quaye",
  ];
  const avatars = [
    "photo-1494790108377-be9c29b29330",
    "photo-1507003211169-0a1dd7228f2d",
    "photo-1438761681033-6461ffad8d80",
    "photo-1500648767791-00dcc994a43e",
    "photo-1544005313-94ddf0286df2",
  ];
  await assertOk(
    "reviews",
    await supabase.from("reviews").insert(
      reviewNames.map((user_name, index) => ({
        product_id: products[index % products.length].id,
        user_name,
        avatar: img(avatars[index % avatars.length], 120, 120),
        rating: 4 + (index % 2),
        title: ["Absolutely premium", "Worth every cedi", "Perfect fit", "Luxury feel", "Instant favorite"][index % 5],
        body: "The fabric quality and finish feel elevated. Fast delivery to Accra and packaging felt premium.",
        verified: index % 3 !== 0,
        created_at: new Date(Date.UTC(2026, 4, 2 + index)).toISOString(),
      }))
    )
  );

  await assertOk(
    "testimonials",
    await supabase.from("testimonials").insert([
      {
        name: "Ama K.",
        role: "Fashion Influencer, Accra",
        avatar: img("photo-1494790108377-be9c29b29330", 160, 160),
        quote: "Trendy Closet feels like a luxury showroom online. The curation is sharp and delivery is consistently fast.",
        rating: 5,
      },
      {
        name: "Kwesi B.",
        role: "Creative Director",
        avatar: img("photo-1507003211169-0a1dd7228f2d", 160, 160),
        quote: "Finally a fashion platform that understands premium menswear and West African style at the same time.",
        rating: 5,
      },
      {
        name: "Nana S.",
        role: "Boutique Owner",
        avatar: img("photo-1438761681033-6461ffad8d80", 160, 160),
        quote: "As a vendor, the dashboard is clean and payouts are transparent. Our sales doubled in two months.",
        rating: 5,
      },
      {
        name: "Lydia O.",
        role: "Young Professional",
        avatar: img("photo-1544005313-94ddf0286df2", 160, 160),
        quote: "The AI stylist actually gets my vibe. I shop less and dress better — that is the dream.",
        rating: 5,
      },
    ])
  );

  const statuses = ["received", "processing", "packed", "shipped", "out_for_delivery", "delivered"];
  const stageLabels = {
    received: "Order Received",
    processing: "Processing",
    packed: "Packed",
    shipped: "Shipped",
    out_for_delivery: "Out For Delivery",
    delivered: "Delivered",
  };

  for (let index = 0; index < 25; index++) {
    const status = statuses[index % statuses.length];
    const selected = [products[index % products.length], products[(index + 7) % products.length]];
    const items = selected.map((product, itemIndex) => ({
      product_id: product.id,
      product_name: product.name,
      image: img(images[(index + itemIndex) % images.length]),
      variant_label: "Black / M",
      quantity: 1 + (itemIndex % 2),
      price: Number(product.price),
    }));
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 500 ? 0 : 35;
    const discount = index % 4 === 0 ? 50 : 0;
    const created_at = new Date(Date.UTC(2026, 5, 1 + (index % 18))).toISOString();
    const order = await assertOk(
      `order-${index}`,
      await supabase
        .from("orders")
        .insert({
          user_id: null,
          order_number: `TC-2026-${1000 + index}`,
          status,
          subtotal,
          shipping,
          discount,
          total: subtotal + shipping - discount,
          created_at,
          estimated_delivery: new Date(new Date(created_at).getTime() + 1000 * 60 * 60 * 24 * 4).toISOString(),
        })
        .select()
        .single()
    );

    await assertOk(
      `order-items-${index}`,
      await supabase.from("order_items").insert(
        items.map((item) => ({ ...item, order_id: order.id }))
      )
    );

    const currentIndex = statuses.indexOf(status);
    await assertOk(
      `order-tracking-${index}`,
      await supabase.from("order_tracking").insert(
        statuses.map((stage, stageIndex) => ({
          order_id: order.id,
          status: stage,
          label: stageLabels[stage],
          done: stageIndex <= currentIndex,
          tracked_at: new Date(new Date(created_at).getTime() + stageIndex * 1000 * 60 * 60 * 18).toISOString(),
        }))
      )
    );
  }

  await assertOk(
    "tickets",
    await supabase.from("tickets").insert([
      ["Wrong size delivered", "open", "high"],
      ["Refund not reflecting", "pending", "medium"],
      ["Vendor payout question", "open", "medium"],
      ["Track delayed shipment", "pending", "high"],
      ["Coupon code not applying", "resolved", "low"],
      ["Product authenticity inquiry", "resolved", "medium"],
      ["Change shipping address", "open", "high"],
      ["Loyalty points missing", "pending", "low"],
      ["Return label request", "resolved", "medium"],
      ["Affiliate dashboard access", "open", "low"],
    ].map(([subject, status, priority], index) => ({
      user_id: null,
      subject,
      status,
      priority,
      created_at: new Date(Date.UTC(2026, 6, 3 + index)).toISOString(),
      last_update: new Date(Date.UTC(2026, 6, 4 + index)).toISOString(),
    })))
  );

  await assertOk(
    "referrals",
    await supabase.from("referrals").insert({
      user_id: null,
      code: "TRENDY-AMA24",
      invited: 12,
      converted: 7,
      earnings: 340,
      points: 1250,
    })
  );

  await assertOk(
    "site_settings",
    await supabase.from("site_settings").upsert([
      {
        key: "loyalty_tiers",
        value: [
          { name: "Member", points: 0, perks: ["Birthday voucher", "Early sale access"] },
          { name: "Insider", points: 1000, perks: ["Free shipping", "Exclusive drops"] },
          { name: "VIP", points: 3000, perks: ["Priority support", "Private previews"] },
          { name: "Icon", points: 7000, perks: ["Personal stylist", "Invite-only events"] },
        ],
      },
    ])
  );

  await assertOk(
    "feature_flags",
    await supabase.from("feature_flags").upsert([
      { key: "ai_stylist", enabled: true, description: "AI fashion recommender" },
      { key: "referral_program", enabled: true, description: "Referral rewards" },
      { key: "vendor_marketplace", enabled: true, description: "Multi-vendor marketplace" },
    ])
  );

  await assertOk(
    "roles",
    await supabase.from("roles").upsert(
      [
        "customer",
        "vendor",
        "admin_manager",
        "finance",
        "support_agent",
        "inventory_manager",
        "marketing_manager",
        "operations_manager",
        "superadmin",
      ].map((key) => ({ key, name: key.replaceAll("_", " ") })),
      { onConflict: "key" }
    )
  );

  console.log(`Seeded ${products.length} products, ${brands.length} brands, ${collections.length} collections, ${vendors.length} vendors.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
