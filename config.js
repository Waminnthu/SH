/* SHOP HERE settings.
   Get these two values from Supabase → Project Settings → API.
   The "anon public" key is safe to put on the website: the security rules in
   supabase/schema.sql only let your admin email change products. */
window.SHOP_CONFIG = {
  SUPABASE_URL: "",        // e.g. "https://abcdxyz.supabase.co"
  SUPABASE_ANON_KEY: "",   // the long "anon public" key
  MESSENGER_PAGE: "102239298946265"   // m.me/<this>
};
