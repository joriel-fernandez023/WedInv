export default function Ornament({
  className = '',
}: {
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-current opacity-50 sm:w-20" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        className="size-4 shrink-0"
      >
        <path d="M12 2.2c1.7 4.2 5.4 6.4 9.8 6.4-4.4 0-8.1 2.2-9.8 6.4-1.7-4.2-5.4-6.4-9.8-6.4 4.4 0 8.1-2.2 9.8-6.4Z" />
        <circle cx="12" cy="19.2" r="1.3" />
      </svg>
      <span className="h-px w-12 bg-current opacity-50 sm:w-20" />
    </div>
  )
}
