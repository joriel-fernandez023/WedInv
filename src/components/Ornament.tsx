export default function Ornament({
  className = '',
}: {
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center ${className}`}
    >
      <span className="h-px w-[8.5rem] bg-current opacity-50 sm:w-[12.5rem]" />
    </div>
  )
}
