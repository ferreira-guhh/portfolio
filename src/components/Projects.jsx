import { projects } from '../data/portfolio'
import { GithubIcon, ExternalIcon, PlayIcon } from './Icons'

const colorMap = {
  electric: {
    badge:  'bg-electric-500/15 text-electric-400 border-electric-500/25',
    tag:    'text-electric-400 border-electric-500/20 bg-electric-500/8',
    accent: '#00aed4',
  },
  violet: {
    badge:  'bg-violet-500/15 text-violet-400 border-violet-500/25',
    tag:    'text-violet-400 border-violet-500/20 bg-violet-500/8',
    accent: '#7c5cfc',
  },
  teal: {
    badge:  'bg-teal-500/15 text-teal-400 border-teal-500/25',
    tag:    'text-teal-400 border-teal-500/20 bg-teal-500/8',
    accent: '#14b8a6',
  },
  pink: {
    badge:  'bg-pink-500/15 text-pink-400 border-pink-500/25',
    tag:    'text-pink-400 border-pink-500/20 bg-pink-500/8',
    accent: '#ec4899',
  },
}

const isVideo = (url) => /linkedin\.com|youtube\.com|youtu\.be/.test(url)

function ProjectLinks({ project }) {
  const video = isVideo(project.liveUrl)
  return (
    <div className="flex flex-wrap gap-3">
      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary"
         aria-label={`${video ? 'Ver vídeo' : 'Ver ao vivo'}: ${project.title}`}>
        {video ? <PlayIcon /> : <ExternalIcon />}
        {video ? 'Ver vídeo' : 'Ver ao vivo'}
      </a>
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-outline"
           aria-label={`Ver código: ${project.title}`}>
          <GithubIcon size={16} />
          Código
        </a>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  const { featured } = project
  const colors = colorMap[project.color]

  return (
    <article className={`project-card card-glass rounded-2xl h-full border transition-all duration-300 ${
      featured
        ? 'border-electric-500/20 hover:border-electric-500/40 lg:grid lg:grid-cols-[1.3fr_1fr] lg:gap-8 lg:items-center'
        : 'border-white/[0.06] hover:border-white/[0.14] flex flex-col'}`}>
      <img src={project.image} alt={project.imageAlt} width="1200" height="750" loading="lazy"
           className={`relative z-10 w-full h-auto ${featured ? 'lg:ml-8 lg:rounded-xl lg:border lg:border-white/10' : ''}`} />

      <div className={`relative z-10 flex flex-col flex-1 ${featured ? 'p-6 md:p-8' : 'p-6'}`}>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {featured && <span className="badge-featured">✦ Projeto Destaque</span>}
          <span className={`text-xs font-mono px-3 py-1 rounded-full border ${colors.badge}`}>{project.subtitle}</span>
        </div>
        <h3 className={`font-display font-bold text-white mb-3 ${featured ? 'text-3xl' : 'text-xl'}`}>{project.title}</h3>
        <p className="text-white/70 leading-relaxed mb-4">{project.description}</p>
        <p className="text-sm text-white/65 leading-relaxed mb-5 pl-4 border-l-2" style={{ borderColor: colors.accent }}>
          <span className="block font-mono text-[11px] text-white/55 mb-1">o desafio</span>
          {project.problem}
        </p>
        {project.metrics && (
          <ul className="mb-5 space-y-1 text-sm text-white/75">
            {project.metrics.map((metric) => (
              <li key={metric}><span className="text-electric-400" aria-hidden="true">✓</span> {metric}</li>
            ))}
          </ul>
        )}
        <ul className="flex flex-wrap gap-2 mb-5" aria-label="Tecnologias">
          {project.tags.map((tag) => (
            <li key={tag} className={`skill-tag ${colors.tag}`}>{tag}</li>
          ))}
        </ul>
        <div className="mt-auto">
          {project.tip && (
            <p className="mb-5 text-sm text-white/70 leading-relaxed rounded-lg p-3 bg-electric-500/10 border border-electric-500/20">
              <span aria-hidden="true">💡 </span>{project.tip}
            </p>
          )}
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projetos" className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-12">
          <p className="font-mono text-sm text-electric-400 mb-3">
            <span className="text-white/40">01. </span>projetos
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            O que já construí
            <span className="block text-white/40">na prática</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.id} className={`reveal ${project.featured ? 'md:col-span-2' : ''}`}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
