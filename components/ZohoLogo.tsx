'use client'

interface ZohoLogoProps {
  className?: string
  width?: number
  height?: number
  showText?: boolean
}

export default function ZohoLogo({ className = '', width = 120, height = 40, showText = false }: ZohoLogoProps) {
  const blockSize = Math.min(width / 4, height)
  
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {/* Z - Green */}
      <div
        className="relative bg-[#0FA36B] rounded-sm shadow-md flex items-center justify-center"
        style={{
          width: `${blockSize}px`,
          height: `${blockSize}px`,
          transform: 'rotate(-2deg)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        {showText && (
          <span className="text-white font-semibold" style={{ fontSize: `${blockSize * 0.4}px` }}>Z</span>
        )}
      </div>
      {/* O - Blue */}
      <div
        className="relative bg-[#2856A3] rounded-sm shadow-md flex items-center justify-center"
        style={{
          width: `${blockSize}px`,
          height: `${blockSize}px`,
          transform: 'rotate(2deg)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        {showText && (
          <span className="text-white font-semibold" style={{ fontSize: `${blockSize * 0.4}px` }}>O</span>
        )}
      </div>
      {/* H - Yellow */}
      <div
        className="relative bg-[#FFB800] rounded-sm shadow-md flex items-center justify-center"
        style={{
          width: `${blockSize}px`,
          height: `${blockSize}px`,
          transform: 'rotate(-1deg)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        {showText && (
          <span className="text-white font-semibold" style={{ fontSize: `${blockSize * 0.4}px` }}>H</span>
        )}
      </div>
      {/* O - Red */}
      <div
        className="relative bg-[#DC143C] rounded-sm shadow-md flex items-center justify-center"
        style={{
          width: `${blockSize}px`,
          height: `${blockSize}px`,
          transform: 'rotate(1deg)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        {showText && (
          <span className="text-white font-semibold" style={{ fontSize: `${blockSize * 0.4}px` }}>O</span>
        )}
      </div>
    </div>
  )
}

