import React from 'react'

function Card({ children, variant = 'default', className = '' }) {
  const baseClasses = 'bg-surface rounded-lg border border-border'
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-modal'
  }

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  )
}

export default Card