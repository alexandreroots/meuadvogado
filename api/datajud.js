// Proxy para a API pública do DataJud/CNJ.
// O navegador não pode chamar o DataJud direto (sem CORS); esta função
// da Vercel repassa a consulta. Só aceita número CNJ de 20 dígitos e
// tribunais da lista — nenhum dado pessoal é guardado aqui.
const TRIBUNAIS = new Set([
  "api_publica_trt10", "api_publica_tjdft", "api_publica_trf1",
  "api_publica_tst", "api_publica_stj", "api_publica_trt2",
  "api_publica_trt15", "api_publica_tjsp", "api_publica_tjrj",
  "api_publica_tjmg", "api_publica_tjgo"
]);
// Chave pública vigente na wiki do DataJud/CNJ (consultada em 29/12/2026).
// Se o CNJ trocar a chave, atualize aqui: https://datajud-wiki.cnj.jus.br/api-publica/acesso/
const DATAJUD_KEY = process.env.DATAJUD_API_KEY ||
  "TXpyMllLSUJIOW84aDU4bldtY2M6ZnQxaTN0WkxRcENaanQzWU9aRGw2dw==";

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Método não permitido." });
    return;
  }
  const body = typeof req.body === "string" ? safeParse(req.body) : (req.body || {});
  const numero = String(body.numero || "").replace(/\D/g, "");
  const tribunal = String(body.tribunal || "");
  if (numero.length !== 20 || !TRIBUNAIS.has(tribunal)) {
    res.status(400).json({ error: "Número CNJ ou tribunal inválido." });
    return;
  }
  try {
    const resp = await fetch(
      "https://api-publica.datajud.cnj.jus.br/" + tribunal + "/_search",
      {
        method: "POST",
        headers: {
          "Authorization": "APIKey " + DATAJUD_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          query: { match: { numeroProcesso: numero } },
          size: 1
        })
      }
    );
    const json = await resp.json().catch(() => null);
    if (!resp.ok || !json) {
      res.status(502).json({ error: "O tribunal não respondeu agora. Tente novamente em alguns minutos." });
      return;
    }
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(json);
  } catch (e) {
    res.status(502).json({ error: "Não foi possível falar com o tribunal agora." });
  }
};

function safeParse(s) {
  try { return JSON.parse(s); } catch (e) { return {}; }
}
