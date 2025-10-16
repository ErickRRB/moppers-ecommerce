-- Seed some initial backpack products
insert into public.products (name, description, price, image_url, category, stock, featured) values
  ('Urban Explorer', 'Perfect for city adventures with padded laptop compartment and water-resistant material', 89.99, '/modern-urban-backpack.png', 'Urban', 50, true),
  ('District Commuter', 'Sleek professional backpack with organized compartments for work essentials', 129.99, '/professional-commuter-backpack.jpg', 'Professional', 30, true),
  ('Adventure Trail', 'Durable hiking backpack with ergonomic design and multiple storage pockets', 149.99, '/outdoor-hiking-backpack.jpg', 'Outdoor', 25, true),
  ('Campus Classic', 'Stylish everyday backpack perfect for students and casual use', 69.99, '/stylish-backpack.jpg', 'Casual', 100, false);
