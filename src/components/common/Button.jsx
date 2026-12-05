export default function Button({
    children,
    variant = 'primary',
    type = 'button',
    onClick,
    className = '',
    disabled = false,
  }) {
    const base =
      'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
    const variants = {
      primary: 'bg-rose-400 text-white hover:bg-rose-500 shadow-sm',
      secondary: 'bg-amber-100 text-amber-900 hover:bg-amber-200',
      outline: 'border border-slate-300 text-slate-700 hover:bg-slate-100',
    };
  
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </button>
    );
  }
  