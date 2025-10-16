-- Create products table for backpacks
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price decimal(10, 2) not null,
  image_url text not null,
  category text,
  stock integer default 0,
  featured boolean default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table public.products enable row level security;

-- Allow anyone to view products (public store)
create policy "products_select_all"
  on public.products for select
  using (true);

-- Only authenticated users can insert products (admin only)
create policy "products_insert_auth"
  on public.products for insert
  with check (auth.uid() is not null);

-- Only authenticated users can update products (admin only)
create policy "products_update_auth"
  on public.products for update
  using (auth.uid() is not null);

-- Only authenticated users can delete products (admin only)
create policy "products_delete_auth"
  on public.products for delete
  using (auth.uid() is not null);

-- Create index for better query performance
create index if not exists products_featured_idx on public.products(featured);
create index if not exists products_created_at_idx on public.products(created_at desc);
