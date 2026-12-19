-- Cada aluno só pode alterar o nome e o username do próprio perfil.
-- Antes podia alterar a linha toda, incluindo is_admin.
-- O REVOKE e o GRANT já foram corridos à mão em produção; repetir não faz mal.
REVOKE INSERT, UPDATE, DELETE ON public.profiles FROM anon, authenticated;
GRANT UPDATE (username, full_name) ON public.profiles TO authenticated;

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

NOTIFY pgrst, 'reload schema';
