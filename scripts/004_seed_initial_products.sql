-- Insert sample backpack products
INSERT INTO products (name, description, price, image_url, category, stock) VALUES
  ('Urban Explorer', 'Perfect for daily commutes with laptop compartment and water-resistant material', 89.99, '/modern-urban-backpack.png', 'Urban', 50),
  ('District Commuter', 'Sleek professional backpack with organized pockets for work essentials', 129.99, '/professional-commuter-backpack.jpg', 'Professional', 30),
  ('Adventure Trail', 'Durable outdoor backpack designed for hiking and camping adventures', 159.99, '/outdoor-hiking-backpack.jpg', 'Outdoor', 25),
  ('Campus Classic', 'Spacious student backpack with multiple compartments for books and tech', 79.99, '/stylish-backpack.jpg', 'Student', 60)
ON CONFLICT DO NOTHING;
