"use client"

import React from "react"

/**
 * Global background video.
 * - Fixed behind all content
 * - Slight blur + dark overlay
 * - Muted + loop + playsInline for seamless background
 *
 * NOTE: Ensure the file exists at /public/bg.mp4 within the web app.
 */
export default function BackgroundVideo() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <video
        className="h-full w-full object-cover opacity-100 [filter:blur(20px)]"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        controls={false}
        disablePictureInPicture
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      {/* Dark overlay to increase contrast */}
      <div className="absolute inset-0 bg-black/70" />
    </div>
  )
}
