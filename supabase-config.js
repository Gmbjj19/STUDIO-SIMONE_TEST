/**
 * Configurações de Conexão com o Supabase
 * Studios e Salão de Beleza Simone
 */

const DEFAULT_SUPABASE_URL = "https://izvgynhvcpnaalsxdmbt.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY = "sb_publishable_EdRHmWEgJFLXCvVm8mCd4w_XWENPE02";

function getSupabaseConfig() {
  let savedUrl = "";
  let savedKey = "";
  try {
    savedUrl = (window.localStorage.getItem('STUDIO_SUPABASE_URL') || "").trim();
    savedKey = (window.localStorage.getItem('STUDIO_SUPABASE_ANON_KEY') || "").trim();
  } catch (e) {
    // Ignore storage access errors in restricted contexts
  }

  return {
    url: savedUrl || DEFAULT_SUPABASE_URL,
    anonKey: savedKey || DEFAULT_SUPABASE_ANON_KEY
  };
}

const SUPABASE_CONFIG = getSupabaseConfig();

// Inicializa o cliente do Supabase com segurança
function getSupabaseClient() {
  const cfg = getSupabaseConfig();
  if (
    typeof window.supabase !== 'undefined' &&
    cfg.url &&
    cfg.anonKey &&
    !cfg.url.includes("SUA_URL") &&
    !cfg.anonKey.includes("SUA_CHAVE")
  ) {
    try {
      return window.supabase.createClient(cfg.url, cfg.anonKey);
    } catch (e) {
      console.warn("Aviso ao conectar no Supabase:", e);
      return null;
    }
  }
  return null;
}
