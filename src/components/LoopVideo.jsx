import { useEffect, useRef, useState } from 'react'

// Muted looping product video with a visible pause control (WCAG 2.2.2).
// It does not autoplay when the visitor prefers reduced motion; the poster shows instead.
export default function LoopVideo({ sources, poster, label, rate = 1, href, linkLabel, className = '' }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [near, setNear] = useState(false)

  // Load and play only while on screen, so off-screen videos cost nothing.
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.defaultPlaybackRate = rate
    v.playbackRate = rate
    // The poster loads only when the video gets close to the screen.
    const nearIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); nearIo.disconnect() } }, { rootMargin: '600px' })
    nearIo.observe(v)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => nearIo.disconnect()
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!v.dataset.userPaused) v.play().catch(() => {}) }
      else v.pause()
    }, { threshold: 0.25 })
    io.observe(v)
    return () => { io.disconnect(); nearIo.disconnect() }
  }, [rate])

  const toggle = () => {
    const v = ref.current
    if (v.paused) { delete v.dataset.userPaused; v.play().catch(() => {}) }
    else { v.dataset.userPaused = '1'; v.pause() }
  }

  const video = (
    <video
      ref={ref} poster={near ? poster : undefined} muted loop playsInline preload="none"
      aria-label={href ? undefined : label} aria-hidden={href ? 'true' : undefined}
      onPlay={(e) => { e.currentTarget.playbackRate = rate; setPlaying(true) }}
      onPause={() => setPlaying(false)}
    >
      {sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
    </video>
  )

  return (
    <div className={`loop-video ${className}`}>
      {href ? <a href={href} target="_blank" rel="noreferrer" className="build-media" aria-label={linkLabel}>{video}</a> : video}
      <button type="button" className="loop-video-toggle" onClick={toggle} aria-label={playing ? `Pause ${label}` : `Play ${label}`}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  )
}
