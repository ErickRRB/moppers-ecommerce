-- Fix RLS policies to allow new users to insert their own role
DROP POLICY IF EXISTS "Users can insert own role" ON user_roles;
DROP POLICY IF EXISTS "Admins can view all roles" ON user_roles;
DROP POLICY IF EXISTS "Admins can update roles" ON user_roles;

-- Allow authenticated users to insert their own role (for new signups)
CREATE POLICY "Users can insert own role"
  ON user_roles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Allow users to view their own role
-- (already exists: "Users can view own role")

-- Allow admins to view all roles (check role in auth.jwt())
CREATE POLICY "Admins can view all roles"
  ON user_roles FOR SELECT
  USING (
    auth.jwt() ->> 'role' = 'admin' OR
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role = 'admin'
    )
  );

-- Allow admins to update roles
CREATE POLICY "Admins can update roles"
  ON user_roles FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      WHERE ur.user_id = auth.uid() AND ur.role = 'admin'
    )
  );
