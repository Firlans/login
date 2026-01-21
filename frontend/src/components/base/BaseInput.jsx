export default function BaseInput({
  id,
  label,
  placeholder,
  className = '',
  ...props
}) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        placeholder={placeholder}
        className={`
          w-full rounded-md border border-gray-300
          px-3 py-2 text-sm text-gray-900
          focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40
          focus:outline-none
          ${className}
        `}
        {...props}
      />
    </div>
  )
}
