import { Link } from 'react-router-dom';

const SIZES = {
  sm: 'px-2.5 py-1 text-sm',
  md: 'px-3 py-1.5 text-base',
  lg: 'px-4 py-2 text-lg',
};

export default function PrimaryButton({ to, href, onClick, type = 'button', size = 'md', className = '', children }) {
  const classes = `inline-flex items-center justify-center gap-1 rounded-full bg-primary font-heading font-semibold text-white
    shadow-soft transition-all duration-200 hover:bg-primary-dark hover:shadow-soft-hover
    active:scale-[0.98] ${SIZES[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
