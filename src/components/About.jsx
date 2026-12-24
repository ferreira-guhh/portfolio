import { profile } from '../data/portfolio'

const highlights = [
  { title: 'Do banco à tela', desc: 'Interface em React, API em Node.js e PostgreSQL no mesmo projeto.' },
  { title: 'Cliente real', desc: 'Site e catálogo da Agromoreli, do levantamento de requisitos à entrega.' },
  { title: 'Código testado', desc: 'Testes automatizados no Financeiro e no Treino, incluindo as contas com dinheiro.' },
]

export default function About() {
  return (
    <section id="sobre" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="reveal mb-12">
          <p className="font-mono text-sm text-electric-400 mb-3">
            <span className="text-white/40">02. </span>sobre mim
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Quem está por trás
            <span className="block text-white/40">do código</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio text */}
          <div className="reveal reveal-delay-1 space-y-5">
            {profile.bio.split('\n').filter(Boolean).map((paragraph, i) => (
              <p key={i} className="text-white/65 leading-relaxed text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Highlight cards */}
          <div className="space-y-4 reveal reveal-delay-2">
            {highlights.map(({ title, desc }) => (
              <div
                key={title}
                className="flex gap-4 p-5 rounded-xl
                           bg-white/[0.025] border border-white/[0.06]
                           hover:border-electric-500/25 hover:bg-white/[0.04]
                           transition-all duration-300 group"
              >
                <span aria-hidden="true" className="text-electric-400 text-xl mt-0.5 group-hover:scale-110 transition-transform">
                  ◈
                </span>
                <div>
                  <h3 className="font-display font-semibold text-white mb-1">{title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}

            {/* Currently learning */}
            <div className="mt-6 p-4 rounded-xl border border-dashed border-white/10
                            bg-gradient-to-br from-violet-500/5 to-transparent">
              <p className="text-xs font-mono text-white/50 mb-2">atualmente estudando</p>
              <div className="flex flex-wrap gap-2">
                {['TypeScript avançado', 'Docker', 'Next.js', 'Testes automatizados'].map((item) => (
                  <span key={item} className="text-xs font-mono text-violet-400/80
                                              bg-violet-500/10 border border-violet-500/20
                                              px-3 py-1 rounded-full">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
