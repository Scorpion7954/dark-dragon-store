-- Dark Dragon Store: esquema inicial para Supabase
-- Ejecutar en Supabase > SQL Editor. Revisar antes de usar en producción.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Celulares','Computación','Consolas','Accesorios')),
  description text not null default '',
  price_ars numeric(12,2) not null check (price_ars >= 0),
  image_url text,
  active boolean not null default true,
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.repair_orders (
  id uuid primary key default gen_random_uuid(),
  tracking_code text not null unique,
  customer_id uuid references public.customers(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  device text not null,
  problem text not null,
  diagnosis text not null default '',
  status text not null default 'Recibido'
    check (status in ('Recibido','En diagnóstico','Esperando repuesto','En reparación','Listo para retirar','Entregado','Cancelado')),
  quoted_price_ars numeric(12,2),
  final_price_ars numeric(12,2),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_phone text not null,
  status text not null default 'Pendiente'
    check (status in ('Pendiente','Confirmado','Pagado','Preparando','Enviado','Entregado','Cancelado')),
  total_ars numeric(12,2) not null check (total_ars >= 0),
  payment_method text,
  payment_reference text,
  created_at timestamptz not null default now()
);

create table if not exists public.sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price_ars numeric(12,2) not null check (unit_price_ars >= 0)
);

create index if not exists repair_orders_tracking_code_idx on public.repair_orders(tracking_code);
create index if not exists repair_orders_created_at_idx on public.repair_orders(created_at desc);
create index if not exists sales_created_at_idx on public.sales(created_at desc);

alter table public.products enable row level security;
alter table public.customers enable row level security;
alter table public.repair_orders enable row level security;
alter table public.sales enable row level security;
alter table public.sale_items enable row level security;

-- Catálogo: cualquiera puede ver solo productos activos.
drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
on public.products for select
to anon, authenticated
using (active = true);

-- Administración: solo usuarios con app_metadata.role = 'admin'.
-- Asignar ese rol desde un entorno confiable; nunca desde el navegador del usuario.
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products"
on public.products for all
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins manage customers" on public.customers;
create policy "Admins manage customers"
on public.customers for all
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins manage repairs" on public.repair_orders;
create policy "Admins manage repairs"
on public.repair_orders for all
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins manage sales" on public.sales;
create policy "Admins manage sales"
on public.sales for all
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins manage sale items" on public.sale_items;
create policy "Admins manage sale items"
on public.sale_items for all
to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- No se habilita lectura pública de reparaciones, clientes ni ventas.
-- El seguimiento público debe implementarse con una Edge Function que valide
-- el código y devuelva únicamente estado, equipo y fechas no sensibles.
