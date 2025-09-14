import React from 'react'
import { User } from 'lucide-react'

function UserAvatar({ user, variant = 'default' }) {
  const initials = user?.companyName
    ?.split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U'

  return (
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
        {initials}
      </div>
      {variant === 'default' && (
        <div className="hidden sm:block">
          <p className="text-sm font-medium text-text-primary">{user?.companyName}</p>
          <p className="text-xs text-text-secondary">{user?.subscriptionTier} Plan</p>
        </div>
      )}
    </div>
  )
}

export default UserAvatar