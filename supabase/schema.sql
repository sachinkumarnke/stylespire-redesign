-- StyleSpire Collection — Supabase schema. Supabase SQL Editor me poora run karein.
create extension if not exists pgcrypto;

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name text not null, image text,
  parent_slug text references categories(slug) on delete set null,
  sort_order int default 0, created_at timestamptz default now());
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name text not null,
  category_slug text references categories(slug),
  sub_slug text, price numeric not null, compare_at numeric,
  description text, features jsonb default '[]', images jsonb default '[]',
  sizes jsonb default '[]', colours jsonb default '[]',
  stock int default 0, sku text unique, tags jsonb default '[]',
  rating numeric default 4.8, reviews_count int default 0,
  deal_ends_at timestamptz, active boolean default true,
  created_at timestamptz default now());
create table if not exists product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  size text, colour text, stock int default 0, sku text);
create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text, phone text unique not null, email text, created_at timestamptz default now());
create table if not exists addresses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete cascade,
  address text, area text, district text, zone text);
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_no text unique not null, customer_name text, customer_phone text,
  address text, area text, district text, zone text,
  subtotal numeric, discount numeric default 0, delivery numeric default 0, total numeric,
  payment text default 'cod', trx_id text, note text,
  status text default 'pending', created_at timestamptz default now());
create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_slug text, name text, size text, colour text, qty int, price numeric);
create table if not exists order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  status text, label text, created_at timestamptz default now());
create table if not exists coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null, percent int not null, active boolean default true);
create table if not exists wishlists (
  id uuid primary key default gen_random_uuid(),
  customer_phone text, product_slug text, created_at timestamptz default now(),
  unique(customer_phone, product_slug));
create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  name text, rating int check (rating between 1 and 5), text text,
  product text, approved boolean default false, created_at timestamptz default now());
create table if not exists settings (key text primary key, value jsonb);
create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  email text unique not null, created_at timestamptz default now());
create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null, created_at timestamptz default now());
create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text, phone text, message text, created_at timestamptz default now());

create index if not exists idx_products_category on products(category_slug);
create index if not exists idx_products_slug on products(slug);
create index if not exists idx_orders_phone on orders(customer_phone);
create index if not exists idx_orders_status on orders(status);

-- RLS: public sirf padh sakta hai (products/categories/approved reviews/settings),
-- likhna sirf service-role (backend) se hota hai.
alter table categories enable row level security;
alter table products enable row level security;
alter table product_variants enable row level security;
alter table customers enable row level security;
alter table addresses enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_events enable row level security;
alter table coupons enable row level security;
alter table wishlists enable row level security;
alter table reviews enable row level security;
alter table settings enable row level security;
alter table admins enable row level security;
alter table newsletter_subscribers enable row level security;
alter table contact_messages enable row level security;

drop policy if exists "public read categories" on categories;
create policy "public read categories" on categories for select using (true);
drop policy if exists "public read products" on products;
create policy "public read products" on products for select using (active = true);
drop policy if exists "public read approved reviews" on reviews;
create policy "public read approved reviews" on reviews for select using (approved = true);
drop policy if exists "public read settings" on settings;
create policy "public read settings" on settings for select using (true);
drop policy if exists "public insert reviews" on reviews;
create policy "public insert reviews" on reviews for insert with check (approved = false);
drop policy if exists "public insert newsletter" on newsletter_subscribers;
create policy "public insert newsletter" on newsletter_subscribers for insert with check (true);
drop policy if exists "public insert contact" on contact_messages;
create policy "public insert contact" on contact_messages for insert with check (true);

-- Order transaction: order + items + pehla event + STOCK DECREMENT ek saath.
-- Stock kam ho to exception ('stock_kam:<slug>') — poora transaction rollback,
-- order nahi banta. Variant (size+colour) row ho to uska stock bhi ghatta hai.
-- NOTE: live project par ye block dobara run karna zaroori hai (create or
-- replace hai, purana function badal jayega, data safe rahega).
create or replace function create_order(
  p_order_no text, p_customer jsonb, p_items jsonb, p_subtotal numeric,
  p_discount numeric, p_delivery numeric, p_total numeric,
  p_payment text, p_trx_id text, p_note text)
returns jsonb language plpgsql security definer as $$
declare v_order_id uuid; item jsonb; v_product_id uuid; v_stock int; v_qty int;
begin
  insert into orders(order_no, customer_name, customer_phone, address, area, district, zone,
    subtotal, discount, delivery, total, payment, trx_id, note)
  values (p_order_no, p_customer->>'name', p_customer->>'phone', p_customer->>'address',
    p_customer->>'area', p_customer->>'district', p_customer->>'zone',
    p_subtotal, p_discount, p_delivery, p_total, p_payment, p_trx_id, p_note)
  returning id into v_order_id;
  for item in select * from jsonb_array_elements(p_items) loop
    v_qty := coalesce((item->>'qty')::int,1);
    select id, stock into v_product_id, v_stock from products
      where slug = item->>'slug' for update;
    if v_product_id is null then
      raise exception 'product_nahi_mila:%', item->>'slug';
    end if;
    if v_stock < v_qty then
      raise exception 'stock_kam:%', item->>'slug';
    end if;
    update products set stock = stock - v_qty where id = v_product_id;
    update product_variants set stock = greatest(stock - v_qty, 0)
      where product_id = v_product_id
        and coalesce(size,'') = coalesce(item->>'size','')
        and coalesce(colour,'') = coalesce(item->>'colour','');
    insert into order_items(order_id, product_slug, name, size, colour, qty, price)
    values (v_order_id, item->>'slug', item->>'name', item->>'size', item->>'colour',
      v_qty, coalesce((item->>'price')::numeric,0));
  end loop;
  insert into order_events(order_id, status, label) values (v_order_id, 'pending', 'Order mil gaya');
  insert into customers(name, phone) values (p_customer->>'name', p_customer->>'phone')
    on conflict (phone) do update set name = excluded.name;
  return jsonb_build_object('order_no', p_order_no, 'id', v_order_id);
end $$;
