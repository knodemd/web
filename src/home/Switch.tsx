export default function Switch({
  on,
  label,
  onChange,
}: {
  on: boolean
  label: string
  onChange: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className="k-switch"
      onClick={onChange}
    >
      <span />
    </button>
  )
}
