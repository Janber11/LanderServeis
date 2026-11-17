export default function Field({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-bone">
        {label}
      </label>
      <input
        id={id}
        name={id}
        {...props}
        className="w-full rounded-xl border border-lined bg-ink px-4 py-3 text-bone placeholder:text-mutd focus:border-sand focus:outline-none focus:ring-1 focus:ring-sand"
      />
    </div>
  )
}
