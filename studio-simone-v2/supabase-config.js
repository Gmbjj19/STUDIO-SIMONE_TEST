/**
 * Configurações de Conexão com o Supabase
 * Studios e Salão de Beleza Simone
 */

const SUPABASE_CONFIG = {
  url: window.localStorage.getItem('STUDIO_SUPABASE_URL') || "https://izvgynhvcpnaalsxdmbt.supabase.co",
  anonKey: window.localStorage.getItem('STUDIO_SUPABASE_ANON_KEY') || "sb_publishable_EdRHmWEgJFLXCvVm8mCd4w_XWENPE02"
};

// Inicializa o cliente do Supabase
function getSupabaseClient() {
  if (typeof window.supabase !== 'undefined' && SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey) {
    try {
      return window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    } catch (e) {
      console.warn("Aviso ao conectar no Supabase:", e);
      return null;
    }
  }
  return null;
}
