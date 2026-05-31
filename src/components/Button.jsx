import { Link } from 'react-router-dom';

export default function Button({ children, variant = 'primary', to, href, className = '', ...props }) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3 rounded font-semibold transition-all duration-200 text-sm md:text-base";
  
  const variants = {
    primary: "bg-[var(--color-secondary)] text-white hover:bg-[#0052a3] hover:shadow-md",
    secondary: "bg-transparent border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-alt2)]",
    accent: "bg-[var(--color-accent)] text-white hover:bg-[#e65a2d] hover:shadow-md",
    link: "bg-transparent text-[var(--color-secondary)] hover:text-[#0052a3] hover:underline px-0 py-0"
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return <Link to={to} className={classes} {...props}>{children}</Link>;
  }
  
  if (href) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
