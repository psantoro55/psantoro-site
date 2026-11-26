"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import {
  buscarCarrinho,
  cotarFrete,
  criarCarrinho,
  definirItem,
  ErroNuvemshop,
  removerItem,
  urlDoCheckout,
  type NsFrete,
} from "@/lib/nuvemshop";

const COOKIE = "ps_sacola";

async function ipDoComprador() {
  const h = await headers();
  return h.get("x-forwarded-for") ?? h.get("x-real-ip");
}

/** Sacola atual (cria uma nova se não houver ou se a antiga expirou). */
async function sacolaAtual(ip: string | null) {
  const jar = await cookies();
  const id = jar.get(COOKIE)?.value;
  const existente = id ? await buscarCarrinho(id, ip) : null;
  if (existente) return existente;
  const nova = await criarCarrinho(ip);
  jar.set(COOKIE, nova.id, { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 60 * 60 * 24 * 30 });
  return nova;
}

export type EstadoSacola = { erro?: string } | undefined;

export async function adicionarASacola(_: EstadoSacola, dados: FormData): Promise<EstadoSacola> {
  const produto = Number(dados.get("produto"));
  const variante = Number(dados.get("variante"));
  if (!produto || !variante) return { erro: "Escolha as opções da peça." };

  const ip = await ipDoComprador();
  try {
    const sacola = await sacolaAtual(ip);
    const ja = sacola.line_items.find((i) => i.variant_id === variante)?.quantity ?? 0;
    await definirItem(sacola.id, produto, variante, ja + 1, ip);
  } catch (e) {
    const codigo = e instanceof ErroNuvemshop ? e.codigo : "";
    return { erro: codigo === "line_item_rejected" ? "Esta opção está sem estoque." : "Não foi possível adicionar. Tente de novo." };
  }
  redirect("/sacola");
}

export async function tirarDaSacola(dados: FormData) {
  const item = String(dados.get("item") ?? "");
  const id = (await cookies()).get(COOKIE)?.value;
  if (id && item) await removerItem(id, item, await ipDoComprador());
  refresh();
}

export async function finalizarCompra() {
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id) redirect("/sacola");
  const url = await urlDoCheckout(id, await ipDoComprador());
  redirect(url);
}

export type EstadoFrete = { opcoes?: NsFrete[]; erro?: string; cep?: string } | undefined;

export async function calcularFrete(_: EstadoFrete, dados: FormData): Promise<EstadoFrete> {
  const cep = String(dados.get("cep") ?? "").replace(/\D/g, "");
  const variante = Number(dados.get("variante"));
  if (cep.length !== 8) return { erro: "Digite um CEP com 8 números.", cep };
  if (!variante) return { erro: "Escolha as opções da peça.", cep };
  try {
    const opcoes = await cotarFrete(variante, cep, 1, await ipDoComprador());
    return opcoes.length ? { opcoes, cep } : { erro: "Nenhuma opção de entrega para este CEP.", cep };
  } catch {
    return { erro: "Não foi possível calcular o frete agora.", cep };
  }
}
