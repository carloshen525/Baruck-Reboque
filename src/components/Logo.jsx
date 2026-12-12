export default function Logo({ size = 'normal', className = '' }) {
  const isLarge = size === 'large';
  const logoClass = isLarge
    ? 'h-16 w-[240px]'
    : 'h-10 w-[150px] sm:h-11 sm:w-[165px]';

  return (
    <img
      src="/images/baruck-logo.png"
      alt="Baruck Reboque"
      className={`object-contain object-left ${logoClass} ${className}`}
    />
  );
}
