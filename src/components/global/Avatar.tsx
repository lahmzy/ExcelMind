// components/Avatar.tsx
import React from 'react'
import Image from 'next/image'

export interface AvatarProps {
  src?: string | null
  alt: string
  width: number
  height: number
  className?: string
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
}) => {
  // Utility to extract initials from a full name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0]?.toUpperCase() ?? '')
      .slice(0, 2)
      .join('')
  }

  const sizeClass = `w-[${width}px] h-[${height}px]`

  return src ? (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`rounded-full object-cover ${className}`}
    />
  ) : (
    <div
      className={`flex items-center justify-center rounded-full bg-gray-200 text-gray-600 font-medium ${className}`}
      style={{ width, height }}
    >
      {getInitials(alt)}
    </div>
  )
}
