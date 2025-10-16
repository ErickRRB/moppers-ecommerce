-- Add the first admin user (run this after signing up with eriickramiirez@gmail.com)
-- Replace 'YOUR_USER_ID' with the actual user ID from auth.users table
-- You can find it by running: SELECT id FROM auth.users WHERE email = 'eriickramiirez@gmail.com';

-- This is a template - you'll need to run this manually with the correct user_id
-- INSERT INTO user_roles (user_id, role) 
-- VALUES ('YOUR_USER_ID', 'admin')
-- ON CONFLICT (user_id) DO UPDATE SET role = 'admin';

-- For now, we'll create a function to make the first user an admin automatically
CREATE OR REPLACE FUNCTION make_first_user_admin()
RETURNS TRIGGER AS $$
BEGIN
  -- Check if this is the first user
  IF (SELECT COUNT(*) FROM auth.users) = 1 THEN
    INSERT INTO user_roles (user_id, role)
    VALUES (NEW.id, 'admin');
  ELSE
    -- All other users are customers by default
    INSERT INTO user_roles (user_id, role)
    VALUES (NEW.id, 'customer');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to automatically assign roles on user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION make_first_user_admin();
