// Teste de conexão com a Storefront API da Nuvemshop (só leitura).
// Uso, na pasta site/:  node --env-file=.env.development.local scripts/teste-nuvemshop.mjs
// O token NUNCA é exibido: o script mostra só o resultado das chamadas.

const loja = process.env.NUVEMSHOP_STORE_ID;
const token = (process.env.NUVEMSHOP_STOREFRONT_TOKEN || "").trim();
const base = `https://storefront-api.tiendanube.com/2026-11/stores/${loja}`;

if (!loja || !token) {
  console.log("ERRO: falta NUVEMSHOP_STORE_ID ou NUVEMSHOP_STOREFRONT_TOKEN no arquivo .env.development.local");
  process.exit(1);
}
console.log(`Token encontrado (${token.length} caracteres). Loja ${loja}.\n`);

async function chamar(caminho) {
  const r = await fetch(base + caminho, { headers: { Authorization: `Bearer ${token}` } });
  const corpo = await r.json().catch(() => ({}));
  return { status: r.status, corpo };
}

// 1. Dados da loja
const a = await chamar("");
if (a.status !== 200) {
  console.log(`1. Loja: FALHOU (HTTP ${a.status}) ->`, a.corpo?.error?.code, a.corpo?.error?.message);
  process.exit(1);
}
const s = a.corpo;
console.log(`1. Loja: OK -> "${s.name}" | moeda ${s.currency} | idioma ${s.language} | ${s.url}`);

// 2. Produtos cadastrados
const b = await chamar("/products?per_page=50&fields=id,name,handle,published,variants");
if (b.status !== 200) {
  console.log(`2. Produtos: FALHOU (HTTP ${b.status}) ->`, b.corpo?.error?.code, b.corpo?.error?.message);
  process.exit(1);
}
const lista = b.corpo.data || [];
console.log(`2. Produtos: OK -> ${b.corpo.pagination?.total ?? lista.length} produto(s)`);
for (const p of lista) {
  console.log(`   - ${p.name} (${p.handle}) ${p.published === false ? "[não publicado]" : ""}`);
  for (const v of p.variants || []) {
    const opcoes = (v.values || []).map((x) => (typeof x === "object" ? Object.values(x)[0] : x)).join(" / ");
    console.log(`       variante ${v.id}: ${opcoes || "(única)"} | R$ ${v.price}${v.promotional_price ? ` (promo R$ ${v.promotional_price})` : ""} | estoque ${v.stock ?? "ilimitado"}`);
  }
}
console.log("\nTeste concluído. Pode copiar este resultado para o Claude.");
