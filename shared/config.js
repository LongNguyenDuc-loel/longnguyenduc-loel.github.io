// Cloud DB Configuration for GitHub Pages (Free Tier Supabase)
// Both `/` (friend's mobile) and `/admin` (your PC) read this file.
// The Supabase `anon` key is safe to commit when paired with the RLS SQL policy in `/admin` -> Settings,
// which blocks INSERT unless `x-access-code` matches and blocks SELECT/UPDATE unless `x-admin-pin` matches!

window.TCC_CLOUD_CONFIG = {
  // Paste your free Supabase project URL & anon public key here (or test locally in /admin -> Settings):
  supabaseUrl: "",
  supabaseAnonKey: "",

  // Set to true if you want `/` to ask your friend for the Access Code before starting
  requireAccessCode: true,

  // Optional SHA-256 hash or plain client check fallback when running offline without Supabase.
  // (When Supabase is connected, Supabase RLS enforces the real secret server-side via headers!)
  offlineAccessCodeHint: "Hỏi chủ phòng để lấy mã vào thi"
};
