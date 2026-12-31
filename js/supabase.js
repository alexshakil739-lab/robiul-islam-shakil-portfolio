
const SUPABASE_URL = "https://kojnqogwppbykqwbmqyy.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_xzCOxKqbglkIcPHyTYl-_w_l9uapThC";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;
