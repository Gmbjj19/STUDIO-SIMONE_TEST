/**
 * Configurações de Conexão com o Supabase
 * Studios e Salão de Beleza Simone
 */

const DEFAULT_SUPABASE_URL = "https://izvgynhvcpnaalsxdmbt.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY = "sb_publishable_EdRHmWEgJFLXCvVm8mCd4w_XWENPE02";

function getSupabaseConfig() {
  const isLocalDev =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  let savedUrl = "";
  let savedKey = "";
  if (isLocalDev) {
    try {
      savedUrl = (window.localStorage.getItem("STUDIO_SUPABASE_URL") || "").trim();
      savedKey = (window.localStorage.getItem("STUDIO_SUPABASE_ANON_KEY") || "").trim();
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  return {
    url: savedUrl || DEFAULT_SUPABASE_URL,
    anonKey: savedKey || DEFAULT_SUPABASE_ANON_KEY
  };
}

const SUPABASE_CONFIG = getSupabaseConfig();

let _singletonSupabaseClient = null;

// Inicializa o cliente do Supabase em singleton seguro
function getSupabaseClient() {
  if (_singletonSupabaseClient) return _singletonSupabaseClient;
  const cfg = getSupabaseConfig();
  if (
    typeof window.supabase !== "undefined" &&
    cfg.url &&
    cfg.anonKey &&
    !cfg.url.includes("SUA_URL") &&
    !cfg.anonKey.includes("SUA_CHAVE")
  ) {
    try {
      _singletonSupabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
      return _singletonSupabaseClient;
    } catch (e) {
      console.warn("Aviso ao conectar no Supabase:", e);
      return null;
    }
  }
  return null;
}
