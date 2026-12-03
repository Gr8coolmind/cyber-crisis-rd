import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
export function Panel({
  title,
  tag,
  children,
  className = '',
}: {
  title?: string;
  tag?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel ${className}`}>
      {title && (
        <div className="panel-heading">
          <h2>{title}</h2>
          {tag}
        </div>
      )}
      {children}
    </section>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="muted">{description}</p>
      </div>
      {action}
    </div>
  );
}
export function EmptySession() {
  return (
    <Panel title="Tu turno comienza aquí">
      <p>Inicia una simulación para acceder al incidente, sus evidencias y las decisiones.</p>
      <Link className="button primary" to="/">
        Ir al inicio
      </Link>
    </Panel>
  );
}
export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: string }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}
