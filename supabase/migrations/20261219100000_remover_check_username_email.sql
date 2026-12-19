-- Permitia a qualquer pessoa confirmar se um par username + email existe.
-- CORRER SÓ DEPOIS de publicar o site: a versão antiga do login ainda a usa.
REVOKE EXECUTE ON FUNCTION public.check_username_email(TEXT, TEXT) FROM PUBLIC, anon, authenticated;

NOTIFY pgrst, 'reload schema';
