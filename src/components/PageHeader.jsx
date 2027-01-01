import React from 'react';

export default function PageHeader({ kicker, title, subtitle }) {
  return (
    <section className="page-header">
      <div className="page-header-wrap">
        {kicker && <div className="page-kicker">{kicker}</div>}
        {title && <h1>{title}</h1>}
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
