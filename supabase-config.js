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
      _singletonSupabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: {
          flowType: "pkce",
          detectSessionInUrl: true,
          persistSession: true,
          autoRefreshToken: true
        }
      });
      return _singletonSupabaseClient;
    } catch (e) {
      console.warn("Aviso ao conectar no Supabase:", e);
      return null;
    }
  }
  return null;
}

// Utilitários compartilhados de autenticação Google OAuth (conta.html e admin.html)
window.SimoneAuth = (() => {
  const OAUTH_RETURN_KEY = "simone_oauth_return";
  const OAUTH_QUERY_KEYS = ["code", "state", "error", "error_code", "error_description"];

  function getCleanRedirectUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    return url.toString();
  }

  function getOAuthCallbackParams() {
    const merged = new URLSearchParams();
    const search = new URLSearchParams(window.location.search);
    const rawHash = window.location.hash ? window.location.hash.replace(/^#/, "") : "";
    const hash = rawHash.includes("=") ? new URLSearchParams(rawHash) : new URLSearchParams();
    for (const [k, v] of search.entries()) merged.set(k, v);
    for (const [k, v] of hash.entries()) merged.set(k, v);
    return merged;
  }

  function hasOAuthCallbackParams() {
    const params = getOAuthCallbackParams();
    return Boolean(
      params.get("code") ||
      params.get("access_token") ||
      params.get("error") ||
      params.get("error_description")
    );
  }

  function clearOAuthUrlParams() {
    try {
      const url = new URL(window.location.href);
      let changed = false;
      OAUTH_QUERY_KEYS.forEach((key) => {
        if (url.searchParams.has(key)) {
          url.searchParams.delete(key);
          changed = true;
        }
      });
      if (url.hash && /(access_token|refresh_token|provider_token|error|error_description)=/i.test(url.hash)) {
        url.hash = "";
        changed = true;
      }
      if (changed) {
        const clean = `${url.pathname}${url.search}${url.hash}`;
        window.history.replaceState({}, document.title, clean);
      }
    } catch {
      // Ignore history API restrictions
    }
  }

  function formatOAuthError(errOrCode, description = "") {
    const raw = [
      typeof errOrCode === "string" ? errOrCode : errOrCode?.message || errOrCode?.msg || errOrCode?.error_code || "",
      description || ""
    ]
      .join(" ")
      .toLowerCase();

    if (raw.includes("provider is not enabled") || raw.includes("unsupported provider")) {
      return "O login com Google ainda não está ativado no Supabase (ative em Authentication → Providers → Google).";
    }
    if (raw.includes("access_denied") || raw.includes("cancelled") || raw.includes("canceled")) {
      return "O acesso com Google foi cancelado. Você pode tentar novamente quando quiser.";
    }
    if (raw.includes("redirect_uri_mismatch") || raw.includes("redirect_to") || raw.includes("not allowed")) {
      return "URL de retorno não autorizada. Verifique as Redirect URLs no Supabase Auth e no Google Cloud.";
    }
    if (raw.includes("database error saving new user")) {
      return "Não foi possível criar seu perfil automaticamente. Reexecute o script supabase-schema.sql no Supabase.";
    }
    if (raw.includes("pkce") || raw.includes("code verifier") || raw.includes("invalid grant")) {
      return "A sessão de retorno do Google expirou. Clique em “Continuar com Google” novamente.";
    }
    return "Não foi possível concluir o acesso com Google. Tente novamente.";
  }

  function getUserDisplayName(user) {
    if (!user) return "";
    const meta = user.user_metadata || {};
    return (
      String(meta.nome || meta.full_name || meta.name || "").trim() ||
      (user.email ? user.email.split("@")[0] : "")
    );
  }

  function getUserGoogleAvatar(user) {
    const meta = user?.user_metadata || {};
    const url = String(meta.avatar_url || meta.picture || "").trim();
    return /^https:\/\//i.test(url) ? url : "";
  }

  function isOAuthOnlyUser(user) {
    if (!user) return false;
    const identities = Array.isArray(user.identities) ? user.identities : [];
    if (identities.length > 0) {
      return !identities.some((id) => id.provider === "email");
    }
    const providers = user.app_metadata?.providers;
    if (Array.isArray(providers) && providers.length > 0) {
      return !providers.includes("email");
    }
    return user.app_metadata?.provider === "google";
  }

  async function startGoogleSignIn(client, returnPage = "conta.html") {
    if (!client) {
      return { error: new Error("SUPABASE_UNAVAILABLE"), errorMessage: "O sistema de contas está indisponível. Tente novamente mais tarde." };
    }
    try {
      window.sessionStorage.setItem(OAUTH_RETURN_KEY, returnPage);
    } catch {
      // Ignore storage errors
    }
    try {
      const { data, error } = await client.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: getCleanRedirectUrl(),
          queryParams: {
            prompt: "select_account"
          }
        }
      });
      if (error) {
        return { error, errorMessage: formatOAuthError(error) };
      }
      return { data, error: null, errorMessage: "" };
    } catch (err) {
      return { error: err, errorMessage: formatOAuthError(err) };
    }
  }

  async function resolveOAuthSession(client) {
    const params = getOAuthCallbackParams();
    const cbError = params.get("error");
    const cbErrorDesc = params.get("error_description") || "";

    try {
      window.sessionStorage.removeItem(OAUTH_RETURN_KEY);
    } catch {
      // Ignore storage errors
    }

    if (cbError) {
      clearOAuthUrlParams();
      return {
        session: null,
        error: new Error(cbErrorDesc || cbError),
        errorMessage: formatOAuthError(cbError, cbErrorDesc)
      };
    }

    const code = params.get("code");
    let { data, error } = await client.auth.getSession();

    if (!data?.session && code && typeof client.auth.exchangeCodeForSession === "function") {
      try {
        const exchanged = await client.auth.exchangeCodeForSession(code);
        if (exchanged.error) {
          error = exchanged.error;
        } else if (exchanged.data?.session) {
          data = { session: exchanged.data.session };
          error = null;
        }
      } catch (exchangeErr) {
        error = exchangeErr;
      }
    }

    if (hasOAuthCallbackParams()) {
      clearOAuthUrlParams();
    }

    if (error) {
      return {
        session: null,
        error,
        errorMessage: formatOAuthError(error)
      };
    }

    return {
      session: data?.session || null,
      error: null,
      errorMessage: ""
    };
  }

  function rescueOAuthRedirectIfNeeded() {
    if (!hasOAuthCallbackParams()) return false;
    const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (currentFile === "conta.html" || currentFile === "admin.html") return false;
    let target = "";
    try {
      target = window.sessionStorage.getItem(OAUTH_RETURN_KEY) || "";
    } catch {
      target = "";
    }
    if (!target || (target !== "conta.html" && target !== "admin.html")) {
      // Default OAuth fallback to conta.html if redirected to site root
      target = "conta.html";
    }
    window.location.replace(`${target}${window.location.search}${window.location.hash}`);
    return true;
  }

  return {
    getCleanRedirectUrl,
    getOAuthCallbackParams,
    hasOAuthCallbackParams,
    clearOAuthUrlParams,
    formatOAuthError,
    getUserDisplayName,
    getUserGoogleAvatar,
    isOAuthOnlyUser,
    startGoogleSignIn,
    resolveOAuthSession,
    rescueOAuthRedirectIfNeeded
  };
})();
