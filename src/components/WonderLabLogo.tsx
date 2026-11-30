interface WonderLabLogoProps {
  size?: number;
  className?: string;
}

export function WonderLabLogo({ size = 42, className = '' }: WonderLabLogoProps) {
  return (
    <img
      src="/logo.svg"
      alt="WonderLab Logo"
      width={size}
      height={size}
      className={`shrink-0 rounded-2xl shadow-md shadow-sky-500/25 ${className}`}
    />
  );
}
