"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

interface ShimmerImageProps {
  src: string
  alt: string
  fill?: boolean
  priority?: boolean
  sizes?: string
  className?: string
}

export function ShimmerImage({
  src,
  alt,
  fill = true,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  className = "",
}: ShimmerImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <>
      {!isLoaded && (
        <div className="absolute inset-0 animate-shimmer" />
      )}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <Image
          src={src}
          alt={alt}
          fill={fill}
          priority={priority}
          sizes={sizes}
          className={className}
          onLoad={() => setIsLoaded(true)}
        />
      </motion.div>
    </>
  )
}
