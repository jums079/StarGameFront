import type { ReactNode } from 'react'

interface StateMessageProps {
  icon: string
  title: string
  children?: ReactNode
  action?: ReactNode
  tone?: 'neutral' | 'error'
}

// Caixa padrão para "nada aqui", "deu erro" etc.
export function StateMessage({ icon, title, children, action, tone = 'neutral' }: StateMessageProps) {
  return (
    <div className={`state state--${tone}`} role={tone === 'error' ? 'alert' : undefined}>
      <span className="state__icon" aria-hidden="true">
        {icon}
      </span>
      <h2 className="state__title">{title}</h2>
      {children && <p className="state__text">{children}</p>}
      {action}
    </div>
  )
}
