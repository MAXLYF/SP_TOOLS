import React from 'react';

export default function SectionHeading({ kicker, title, description, center = false, style }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`} style={style}>
      {kicker && <div className="kicker">{kicker}</div>}
      {title && <h2>{title}</h2>}
      {description && <p>{description}</p>}
    </div>
  );
}
