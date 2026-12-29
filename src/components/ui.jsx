import { asset } from '../lib/router.jsx'
import { imageSizes } from '../data/imageSizes.js'

export const DRAFT = import.meta.env.DEV

// Shown only while developing, so blanks never reach the live site.
export function Missing({ children }) {
  return DRAFT ? <p className="border border-dashed border-line px-4 py-3 font-mono text-sm text-soft">To be added: {children}</p> : null
}

const dot = { Completed: 'bg-accent', Ongoing: 'border-2 border-accent', Planned: 'border-2 border-soft' }
export function Status({ children }) {
  return <span className="inline-flex items-center gap-2 font-mono text-sm"><i className={`size-2.5 rounded-full ${dot[children]}`} aria-hidden="true" />{children}</span>
}

export function Picture({ name, alt, eager, className = '' }) {
  const [width, height] = imageSizes[name] || []
  return <img src={asset(`images/${name}.webp`)} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={className} />
}

export function PageHead({ title, children }) {
  return <div className="wrap pt-20 pb-14 sm:pt-32 sm:pb-20"><h1 className="h1 max-w-4xl">{title}</h1>{children && <p className="mt-6 max-w-2xl text-lg text-soft">{children}</p>}</div>
}

// Rule and label that open each section of the home page.
export function Mark({ children, right }) {
  return <div className="mb-14 flex justify-between gap-6 border-t border-line pt-5 font-mono text-sm text-soft sm:mb-20"><span className="flex items-center gap-3 text-accent"><i aria-hidden="true" className="size-2 bg-accent" />{children}</span>{right && <span className="hidden sm:block">{right}</span>}</div>
}

export function BlockDiagram({ flow, compact }) {
  return (
    <ol className={compact ? 'flex h-full flex-col justify-center gap-5 p-6' : 'flex flex-col gap-7 lg:flex-row lg:items-stretch'} aria-label="System diagram, in signal order">
      {flow.map((column, i) => (
        <li key={i} className={`relative flex flex-1 gap-3 ${compact ? 'flex-none' : 'lg:flex-col lg:justify-center'}`}>
          {i > 0 && <span aria-hidden="true" className={`absolute left-6 w-px bg-accent ${compact ? '-top-5 h-5' : '-top-7 h-7 lg:top-1/2 lg:-left-7 lg:h-px lg:w-7'}`} />}
          {column.map(([name, note]) => (
            <div key={name} className={`flex-1 rounded border border-line bg-bg ${compact ? 'px-3 py-2' : 'p-4 lg:flex-none'}`}>
              <strong className={`block font-semibold leading-snug ${compact ? 'text-[15px]' : ''}`}>{name}</strong>
              {!compact && <span className="font-mono text-sm text-soft">{note}</span>}
            </div>
          ))}
        </li>
      ))}
    </ol>
  )
}
