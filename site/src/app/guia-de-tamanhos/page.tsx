import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import { AvisoPrototipo, Rodape } from "@/components/Blocos";
import { linkWhatsApp } from "@/lib/contato";
import { titulo } from "@/lib/menu";

export const metadata = { title: titulo("Guia de tamanhos de anel") };

// Numeração brasileira de aro: circunferência interna ≈ 40 + aro, em milímetros.
// Diâmetro = circunferência ÷ π. CONFERIR com a aneleira do ateliê antes do lançamento.
const AROS = Array.from({ length: 19 }, (_, i) => 10 + i);
const mm = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const COMO = [
  {
    titulo: "Com uma aneleira",
    texto:
      "O jeito mais seguro. Qualquer joalheria tem uma aneleira, o molho de aros numerados. Experimente até um deslizar com leve resistência pela junta e não girar solto no dedo. O número marcado é o seu aro.",
  },
  {
    titulo: "Com um anel que já serve",
    texto:
      "Escolha um anel que sirva bem no dedo certo. Meça com uma régua o diâmetro interno, de borda a borda por dentro, em milímetros, e procure o valor na coluna do diâmetro.",
  },
  {
    titulo: "Com uma tira de papel",
    texto:
      "Corte uma tira fina de papel, sem elástico. Passe em volta da base do dedo, sem apertar, e marque onde as pontas se encontram. Abra a tira, meça da ponta até a marca em milímetros e procure o valor na coluna da circunferência.",
  },
];

const DICAS = [
  "Meça no fim do dia: os dedos incham com o calor e ao longo do dia, e encolhem no frio.",
  "Confira se o anel passa pela junta. Se a junta for mais grossa que a base do dedo, considere a medida da junta.",
  "Anéis largos apertam mais. Para aros com mais de 6 mm de largura, escolha um número acima.",
  "Ficou entre dois números? Escolha o maior.",
  "Para presente, um anel que a pessoa já usa, no mesmo dedo, é a melhor referência.",
];

export default function GuiaDeTamanhos() {
  const duvida = linkWhatsApp("Olá! Tenho uma dúvida sobre o tamanho do anel.");
  return (
    <div className="tema-escuro flex min-h-full flex-1 flex-col bg-fundo text-texto">
      <AvisoPrototipo />
      <Cabecalho />
      <main className="mx-auto w-full max-w-[1100px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <h1 className="text-5xl font-light lg:text-7xl">Guia de tamanhos</h1>
        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-suave">
          Acertar o tamanho do anel é a dúvida mais comum, e a mais importante. Três jeitos simples de descobrir o seu
          aro, do mais preciso ao mais prático.
        </p>

        <ol className="mt-14 grid gap-px border-y border-linha md:grid-cols-3">
          {COMO.map((c, i) => (
            <li key={c.titulo} className="py-8 md:pr-8">
              <p className="serifa text-4xl font-light text-destaque">{i + 1}</p>
              <h2 className="mt-3 text-2xl font-light">{c.titulo}</h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-suave">{c.texto}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-20">
          <section aria-labelledby="tabela">
            <h2 id="tabela" className="text-3xl font-light">Tabela de aros</h2>
            <table className="mt-6 w-full text-left text-sm font-light">
              <thead className="text-suave">
                <tr className="border-b border-linha">
                  <th scope="col" className="py-3 font-light">Aro</th>
                  <th scope="col" className="py-3 font-light">Diâmetro interno</th>
                  <th scope="col" className="py-3 font-light">Circunferência</th>
                </tr>
              </thead>
              <tbody>
                {AROS.map((a) => (
                  <tr key={a} className="border-b border-linha">
                    <td className="py-2.5 text-texto">{a}</td>
                    <td className="py-2.5">{mm((40 + a) / Math.PI)} mm</td>
                    <td className="py-2.5">{40 + a} mm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section aria-labelledby="dicas">
            <h2 id="dicas" className="text-3xl font-light">Dicas</h2>
            <ul className="mt-6 space-y-4 font-light leading-relaxed text-suave">
              {DICAS.map((d) => (
                <li key={d} className="border-l border-destaque pl-4">{d}</li>
              ))}
            </ul>
            <div className="mt-12 border border-linha p-6">
              <p className="text-xl font-light">Ainda em dúvida?</p>
              <p className="mt-2 text-sm font-light leading-relaxed text-suave">
                Fale com a gente antes de comprar. Se o anel não servir, ele pode ser ajustado: veja as condições em{" "}
                <Link href="/sob-encomenda" className="text-texto underline decoration-linha underline-offset-4 hover:decoration-destaque">
                  SobEncomenda
                </Link>
                .
              </p>
              {duvida && (
                <a href={duvida} target="_blank" rel="noopener" className="rotulo mt-6 inline-block border border-linha px-6 py-4 transition-colors hover:border-destaque">
                  Tirar dúvidas pelo WhatsApp
                </a>
              )}
            </div>
          </section>
        </div>
      </main>
      <Rodape />
    </div>
  );
}
