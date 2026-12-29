// Cloud DB Configuration for GitHub Pages (Free Tier Supabase)
// Both `/` (friend's mobile) and `/admin` (your PC) read this file.
// The publishable key (`sb_publishable_...`) is safe for public frontend repos:
// Row-Level Security on Supabase blocks INSERT without `x-access-code`
// and blocks SELECT/UPDATE/DELETE without `x-admin-pin`.

window.TCC_CLOUD_CONFIG = {
  supabaseUrl: "https://kzswxkbumpbawnpihfea.supabase.co",
  supabaseAnonKey: "sb_publishable_44TDhlgCbBxHU8Dscjaj_Q_t1aBbZfr",
  requireAccessCode: true
};
