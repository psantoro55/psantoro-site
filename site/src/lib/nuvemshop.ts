import "server-only";

// Cliente da Storefront API da Nuvemshop (versão 2026-11).
// SÓ roda no servidor: o token nunca vai para o navegador.
// Variáveis: NUVEMSHOP_STORE_ID e NUVEMSHOP_STOREFRONT_TOKEN (.env.development.local / Vercel).

const VERSAO = "2026-11";

export type NsImagem = { id: number; src: string; alt: string; width: number; height: number };
export type NsVariante = {
  id: number;
  product_id: number;
  image_id: number | null;
  values: string[];
  price: string | null;
  promotional_price: string | null;
  stock: number | null;
  stock_management: boolean;
};
export type NsProduto = {
  id: number;
  name: string;
  handle: string;
  description: string;
  attributes: string[];
  variants: NsVariante[];
  images: NsImagem[];
  published?: boolean;
};
export type NsItem = {
  id: string;
  product_id: number;
  variant_id: number;
  name: string;
  variant_options: { value: string }[];
  image: NsImagem | null;
  quantity: number;
  instructions: { can_remove: boolean; can_update_quantity: boolean };
  cost: { unit_price: string; compare_at_unit_price: string | null; subtotal: string; total: string };
};
export type NsCarrinho = {
  id: string;
  currency: string;
  total_quantity: number;
  line_items: NsItem[];
  cost: { subtotal: string; discount: string; shipping: string | null; total: string };
};
export type NsFrete = {
  code: string;
  name: string;
  price: string;
  date?: string;
  detail?: string;
  days_until?: { start: number; end: number; working_start: number; working_end: number };
};

export class ErroNuvemshop extends Error {
  constructor(
    public status: number,
    public codigo: string,
    mensagem: string,
  ) {
    super(`Nuvemshop ${status} ${codigo}: ${mensagem}`);
  }
}

/** A loja está ligada? No protótipo público (sem token na Vercel), as páginas de compra
 *  mostram "a loja abre em breve" em vez de erro. */
export function lojaConfigurada() {
  return Boolean(process.env.NUVEMSHOP_STORE_ID && process.env.NUVEMSHOP_STOREFRONT_TOKEN?.trim());
}

function credenciais() {
  const loja = process.env.NUVEMSHOP_STORE_ID;
  const token = process.env.NUVEMSHOP_STOREFRONT_TOKEN?.trim();
  if (!loja || !token) throw new Error("Faltam NUVEMSHOP_STORE_ID / NUVEMSHOP_STOREFRONT_TOKEN no servidor.");
  return { loja, token };
}

/** IP público do comprador (exigido nas chamadas feitas em nome dele). Em localhost não há. */
function ipValido(ip?: string | null) {
  if (!ip) return undefined;
  const limpo = ip.split(",")[0].trim();
  if (!limpo || limpo === "::1" || limpo.startsWith("127.") || limpo === "localhost") return undefined;
  return limpo;
}

async function chamar<T>(
  caminho: string,
  { metodo = "GET", corpo, ipComprador }: { metodo?: string; corpo?: unknown; ipComprador?: string | null } = {},
): Promise<T> {
  const { loja, token } = credenciais();
  const cabecalhos: Record<string, string> = { Authorization: `Bearer ${token}`, Accept: "application/json" };
  const ip = ipValido(ipComprador);
  if (ip) cabecalhos["X-LinkedStore-Buyer-IP"] = ip;
  if (corpo !== undefined) cabecalhos["Content-Type"] = "application/json";

  const r = await fetch(`https://storefront-api.tiendanube.com/${VERSAO}/stores/${loja}${caminho}`, {
    method: metodo,
    headers: cabecalhos,
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
    cache: "no-store",
  });
  if (r.status === 204) return undefined as T;
  const json = await r.json().catch(() => ({}));
  if (!r.ok) throw new ErroNuvemshop(r.status, json?.error?.code ?? "desconhecido", json?.error?.message ?? r.statusText);
  return json as T;
}

const CAMPOS_PRODUTO = "id,name,handle,description,attributes,variants,images,published";

export async function listarProdutos() {
  const r = await chamar<{ data: NsProduto[] }>(`/products?per_page=200&fields=${CAMPOS_PRODUTO}`);
  return r.data;
}

export async function buscarProduto(handle: string) {
  try {
    return await chamar<NsProduto>(`/products/${encodeURIComponent(handle)}?fields=${CAMPOS_PRODUTO}`);
  } catch (e) {
    if (e instanceof ErroNuvemshop && e.status === 404) return null;
    throw e;
  }
}

export async function criarCarrinho(ip?: string | null) {
  return (await chamar<{ cart: NsCarrinho }>("/carts", { metodo: "POST", corpo: {}, ipComprador: ip })).cart;
}

export async function buscarCarrinho(id: string, ip?: string | null) {
  try {
    return (await chamar<{ cart: NsCarrinho }>(`/carts/${encodeURIComponent(id)}`, { ipComprador: ip })).cart;
  } catch (e) {
    if (e instanceof ErroNuvemshop && e.status === 404) return null;
    throw e;
  }
}

/** Define a quantidade da variante na sacola (a API substitui a quantidade, não soma). */
export async function definirItem(carrinho: string, produto: number, variante: number, quantidade: number, ip?: string | null) {
  return (
    await chamar<{ cart: NsCarrinho }>(`/carts/${encodeURIComponent(carrinho)}/line-items`, {
      metodo: "POST",
      corpo: { product_id: produto, variant_id: variante, quantity: quantidade },
      ipComprador: ip,
    })
  ).cart;
}

export async function removerItem(carrinho: string, item: string, ip?: string | null) {
  return chamar<{ cart: NsCarrinho } | undefined>(
    `/carts/${encodeURIComponent(carrinho)}/line-items/${encodeURIComponent(item)}`,
    { metodo: "DELETE", ipComprador: ip },
  );
}

export async function urlDoCheckout(carrinho: string, ip?: string | null) {
  return (
    await chamar<{ checkout_url: string }>(`/carts/${encodeURIComponent(carrinho)}/checkout`, {
      metodo: "POST",
      corpo: {},
      ipComprador: ip,
    })
  ).checkout_url;
}

export async function cotarFrete(variante: number, cep: string, quantidade = 1, ip?: string | null) {
  return (
    await chamar<{ shipping_options: NsFrete[] }>("/shipping-options", {
      metodo: "POST",
      corpo: { zip_code: cep, variant_id: variante, quantity: quantidade },
      ipComprador: ip,
    })
  ).shipping_options;
}

/** Preço que o cliente paga: o promocional, quando houver. */
export function precoFinal(v: Pick<NsVariante, "price" | "promotional_price">) {
  return Number(v.promotional_price ?? v.price ?? 0);
}
