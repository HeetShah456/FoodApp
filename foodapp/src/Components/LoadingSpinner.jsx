import React from 'react'

const LoadingSpinner = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-base-100 px-4">
      <div role="status" className="flex flex-col items-center gap-3">
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute h-12 w-12 rounded-full bg-orange-400/20 blur-xl sm:h-16 sm:w-16"
          />
          <span
            aria-hidden="true"
            className="loading loading-infinity h-16 w-16 bg-gradient-to-tr from-amber-400 via-orange-500 to-red sm:h-20 sm:w-20 md:h-24 md:w-24"
          />
        </div>
        <span className="text-sm font-medium tracking-wide text-base-content/70 sm:text-base">
          Loading...
        </span>
      </div>
    </div>
  )
}

export default LoadingSpinner
