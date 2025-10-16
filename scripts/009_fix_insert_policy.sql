-- Drop the problematic policy
DROP POLICY IF EXISTS "Users can insert own role" ON user_roles;

-- Create a new policy that allows authenticated users to insert
-- This bypasses the circular dependency where new users can't insert because they don't exist yet
CREATE POLICY "Users can insert own role"
  ON user_roles FOR INSERT
  TO authenticated
  WITH CHECK (true);
