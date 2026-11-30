/**
 * Configurações de Conexão com o Supabase
 * Studios e Salão de Beleza Simone
 * 
 * Para ativar o banco de dados na nuvem:
 * 1. Crie seu projeto em https://supabase.com
 * 2. Copie a URL do projeto e a chave anônima (anon public key) em Project Settings > API
 * 3. Cole abaixo nas variáveis SUPABASE_URL e SUPABASE_ANON_KEY
 */

const SUPABASE_CONFIG = {
  // Exemplo: "https://xyzcompany.supabase.co"
  url: window.localStorage.getItem('STUDIO_SUPABASE_URL') || "https://SUA_URL_DO_PROJETO.supabase.co",
  
  // Exemplo: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  anonKey: window.localStorage.getItem('STUDIO_SUPABASE_ANON_KEY') || "SUA_CHAVE_ANONIMA_AQUI"
};

// Inicializa o cliente do Supabase se o SDK estiver carregado e as chaves configuradas
function getSupabaseClient() {
  if (typeof window.supabase !== 'undefined' && SUPABASE_CONFIG.url && !SUPABASE_CONFIG.url.includes("SUA_URL")) {
    try {
      return window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
    } catch (e) {
      console.warn("Aviso ao conectar no Supabase:", e);
      return null;
    }
  }
  return null;
}
