import React from 'react'

function InputGroup({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false,
  variant = 'default',
  options = [],
  className = ''
}) {
  const baseInputClasses = `
    w-full px-3 py-2 border border-border rounded-md shadow-sm
    focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
    text-text-primary placeholder-text-secondary
  `

  const renderInput = () => {
    if (variant === 'withDropdown' || type === 'select') {
      return (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={baseInputClasses}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )
    }

    if (type === 'textarea') {
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          rows={4}
          className={`${baseInputClasses} resize-vertical`}
        />
      )
    }

    return (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={baseInputClasses}
      />
    )
  }

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {renderInput()}
    </div>
  )
}

export default InputGroup