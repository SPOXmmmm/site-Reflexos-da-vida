import React, { useState } from "react";
import { Play, Lock, Flame, Star, Search, ChevronRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const stories = [
  {
    id: 1,
    title: "O Mendigo Humilhado na Loja de Caminhões",
    tag: "Plot twist",
    parts: 3,
    teaser: "Ele entrou só para olhar um caminhão, mas foi humilhado na frente de todos. O final deixou a loja em silêncio.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1200&auto=format&fit=crop",
    checkout: "https://SEU-LINK-DA-KIWIFY-AQUI.com/historia-1-parte-1",
  },
  {
    id: 2,
    title: "A Mendiga Que Era Dona do Restaurante",
    tag: "Mais vista",
    parts: 5,
    teaser: "Ela não disse uma palavra. Mesmo assim, o garçom a expulsou. O que aconteceu depois mudou tudo.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    checkout: "https://SEU-LINK-DA-KIWIFY-AQUI.com/historia-2-parte-1",
  },
  {
    id: 3,
    title: "O Funcionário Demitido Por Ajudar Uma Senhora",
    tag: "Emocionante",
    parts: 4,
    teaser: "Ele pagou a compra de uma senhora com o próprio dinheiro. Minutos depois, perdeu o emprego.",
    image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?q=80&w=1200&auto=format&fit=crop",
    checkout: "https://SEU-LINK-DA-KIWIFY-AQUI.com/historia-3-parte-1",
  },
];

export default function HistoriasPagas() {
  const [query, setQuery] = useState("");
  const filteredStories = stories.filter((story) =>
    story.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/70 via-zinc-950 to-zinc-950" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-100">
              <Flame size={16} /> Histórias com finais surpreendentes
            </div>
            <h1 className="text-4xl font-black leading-tight md:text-6xl">
              Assista histórias completas que começam no Facebook e terminam aqui.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-zinc-300">
              Veja continuações exclusivas, partes 2, 3, 4 e 5, com acesso rápido e seguro pelo checkout da Kiwify.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#historias" className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-6 py-4 font-bold shadow-lg shadow-red-950/40 transition hover:bg-red-500">
                Ver histórias agora <ChevronRight className="ml-2" size={20} />
              </a>
              <a href="#como-funciona" className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-4 font-bold text-zinc-100 transition hover:bg-white/10">
                Como funciona
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8" id="historias">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-400">Catálogo premium</p>
            <h2 className="mt-2 text-3xl font-black">Escolha uma história</h2>
            <p className="mt-2 text-zinc-400">Cada parte saía por R$ 10,00, mas hoje está liberada por apenas R$ 1,99.</p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 md:w-80">
            <Search size={18} className="text-zinc-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar história..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-500"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {filteredStories.map((story) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/30"
            >
              <div className="relative h-56 overflow-hidden">
                <img src={story.image} alt="Cena da história" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold">{story.tag}</span>
                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-sm text-zinc-100">
                  <Play size={16} /> {story.parts} partes disponíveis
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-black leading-tight">{story.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{story.teaser}</p>
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-black/30 p-4">
                  <div>
                    <p className="text-xs text-zinc-500">Acesso por parte</p>
                    <div className="flex flex-col">
                      <span className="text-sm text-zinc-500 line-through">De R$ 10,00</span>
                      <p className="text-2xl font-black text-white">Por R$ 1,99</p>
                    </div>
                  </div>
                  <Lock size={22} className="text-red-400" />
                </div>
                <a href={story.checkout} className="mt-5 flex w-full items-center justify-center rounded-2xl bg-red-600 px-5 py-4 font-bold transition hover:bg-red-500">
                  Liberar agora por R$ 1,99
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [Play, "1. Você ficou curioso?", "Você gostou tanto daquele vídeo que agora quer descobrir a continuação e saber o que realmente acontece no final."],
            [Lock, "2. Libere a continuação", "Por um valor que é praticamente preço de banana, você desbloqueia a continuação da história que tanto queria assistir."],
            [ShieldCheck, "3. Assista agora", "Depois da compra, você recebe acesso instantâneo para continuar assistindo sem interrupções."],
          ].map(([Icon, title, text]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <Icon className="text-red-400" size={28} />
              <h3 className="mt-4 text-xl font-black">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-red-500/20 bg-gradient-to-r from-red-950/70 to-zinc-900 p-8 md:p-10">
          <div className="flex items-center gap-2 text-yellow-300">
            <Star size={20} fill="currentColor" /> <Star size={20} fill="currentColor" /> <Star size={20} fill="currentColor" />
          </div>
          <h2 className="mt-4 text-3xl font-black">Quer ver o final antes que saia do ar?</h2>
          <p className="mt-3 max-w-2xl text-zinc-300">
            As continuações são liberadas em partes para manter o suspense. Escolha a história, compre a parte desejada e assista imediatamente.
          </p>
          <a href="#historias" className="mt-6 inline-flex rounded-2xl bg-white px-6 py-4 font-black text-zinc-950 transition hover:bg-zinc-200">
            Ver catálogo
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-zinc-500">
        © 2026 Histórias Premium. Todos os direitos reservados. Pagamentos processados pela Kiwify.
      </footer>
    </main>
  );
}
