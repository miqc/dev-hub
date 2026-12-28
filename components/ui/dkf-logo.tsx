/**
 * Wordmark da DKF Digital em `currentColor`: herda a cor do contexto, escala
 * junto com a tipografia e funciona tanto na tela quanto no PDF do deck.
 */
export function DkfLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-baseline gap-1.5 font-display font-bold uppercase leading-none tracking-[-0.04em] ${className}`}
    >
      <span>DKF</span>
      <span className="text-[.62em] font-medium tracking-[.3em] opacity-70">Digital</span>
    </span>
  );
}
