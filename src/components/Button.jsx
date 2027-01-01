import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  className = '',
  type = 'button',
  onClick,
  target,
  rel,
  download,
  ...props
}) {
  const combinedClassName = `btn btn-${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={combinedClassName} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={combinedClassName}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        download={download}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClassName} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
