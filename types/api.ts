// Bentuk JSON dari service Rust (spec §4.3). Snapshot dari respons live 2026-12-06.
// Semua harga integer rupiah — tidak ada float di jalur uang.

export interface Category {
  id: string;
  slug: string;
  name: string;
  parent_id: string | null;
  position: number;
}

export interface Variant {
  id: string;
  product_id: string;
  sku: string;
  size: string | null;
  size_system: string | null;
  color: string | null;
  price: number;
  stock: number;
  reserved: number;
  weight_gram: number | null;
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt: string | null;
  position: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  brand: string | null;
  category_id: string | null;
  base_price: number;
  compare_at_price: number | null;
  currency: string;
  status: string;
  hero_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductDetail extends Product {
  variants: Variant[];
  images: ProductImage[];
}

export interface Facets {
  sizes: string[];
  colors: string[];
  brands: string[];
  min_price: number;
  max_price: number;
}

export interface Meta {
  page: number;
  per_page: number;
  total: number;
}

export interface Page<T> {
  data: T[];
  meta?: Meta | null;
}

export interface Item<T> {
  data: T;
}

export interface CartItem {
  sku: string;
  product_slug: string;
  name: string;
  price: number;
  qty: number;
  size?: string | null;
  color?: string | null;
  image?: string | null;
}

export interface Cart {
  id: string;
  items: CartItem[];
  created_at: number;
  updated_at: number;
  subtotal: number;
  item_count: number;
}

export interface CreatedCart {
  cart_id: string;
  guest_token: string;
}

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export interface OrderLine {
  sku: string;
  product_slug: string;
  name: string;
  size: string | null;
  color: string | null;
  unit_price: number;
  qty: number;
  line_total: number;
}

export interface Order {
  id: string;
  order_no: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  ship_address: string;
  ship_city: string;
  ship_postal: string;
  note: string | null;
  subtotal: number;
  shipping_cost: number;
  total: number;
  currency: string;
  status: OrderStatus;
  payment_method: string | null;
  payment_ref: string | null;
  created_at: string;
  updated_at: string;
  items: OrderLine[];
}

export interface PaymentInstructions {
  method: string;
  bank: string;
  account_name: string;
  va_number: string;
  amount: number;
  expires_in_minutes: number;
}

export interface CheckoutResult {
  order: Order;
  payment_instructions: PaymentInstructions;
}

export interface CheckoutPayload {
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  ship_address: string;
  ship_city: string;
  ship_postal: string;
  note?: string | null;
  shipping_cost?: number;
  items: { sku: string; product_slug: string; qty: number }[];
}

// Auth service (services/auth, port 8084). Satu-satunya bentuk user yang
// meninggalkan service: tanpa hash, tanpa identitas eksternal.
export interface AuthUser {
  id: string;
  email: string;
  display_name: string | null;
  created_at: string;
}
