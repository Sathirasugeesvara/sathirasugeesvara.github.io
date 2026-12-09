import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useSeasonalTheme } from './SeasonalProvider'

export default function SeasonalEffects() {
  const canvasRef = useRef(null)
  const { activeId, preferences } = useSeasonalTheme()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!['christmas', 'poson'].includes(activeId) || !preferences.animations || shouldReduceMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let frame
    let width = 0
    let height = 0
    const particles = []

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    if (activeId === 'poson') {
      const posonIcons = ['🪷', '🏮', '🦌', '🪔', '🌕', '✨']
      const makePosonIcon = (y = -36) => ({
        x: Math.random() * width,
        y,
        vx: (Math.random() - 0.5) * 0.35,
        speed: 0.55 + Math.random() * 0.7,
        size: 19 + Math.random() * 9,
        alpha: 0.72 + Math.random() * 0.24,
        rotation: (Math.random() - 0.5) * 0.12,
        rotationSpeed: (Math.random() - 0.5) * 0.004,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.018,
        icon: posonIcons[Math.floor(Math.random() * posonIcons.length)],
      })

      resize()
      const count = width < 768 ? 14 : 24
      for (let i = 0; i < count; i += 1) {
        particles.push(makePosonIcon(Math.random() * height))
      }

      let previousPosonTime = 0
      const drawPoson = (time) => {
        if (document.hidden) return
        const delta = previousPosonTime
          ? Math.min((time - previousPosonTime) / 16.67, 2)
          : 1
        previousPosonTime = time
        context.clearRect(0, 0, width, height)

        for (const particle of particles) {
          particle.sway += particle.swaySpeed * delta
          particle.x += (particle.vx + Math.sin(particle.sway) * 0.28) * delta
          particle.y += particle.speed * delta
          particle.rotation += particle.rotationSpeed * delta

          if (particle.y > height + 40) {
            Object.assign(particle, makePosonIcon())
            continue
          }

          context.save()
          context.translate(particle.x, particle.y)
          context.rotate(particle.rotation)
          context.globalAlpha = particle.alpha
          context.font = `${particle.size}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`
          context.textAlign = 'center'
          context.textBaseline = 'middle'
          context.shadowColor = 'rgba(255, 220, 150, 0.55)'
          context.shadowBlur = 7
          context.fillText(particle.icon, 0, 0)
          context.restore()
        }

        frame = window.requestAnimationFrame(drawPoson)
      }

      const handlePosonVisibility = () => {
        if (document.hidden) {
          window.cancelAnimationFrame(frame)
          previousPosonTime = 0
        } else {
          frame = window.requestAnimationFrame(drawPoson)
        }
      }

      window.addEventListener('resize', resize)
      document.addEventListener('visibilitychange', handlePosonVisibility)
      frame = window.requestAnimationFrame(drawPoson)
      return () => {
        window.cancelAnimationFrame(frame)
        window.removeEventListener('resize', resize)
        document.removeEventListener('visibilitychange', handlePosonVisibility)
      }
    }

    let previousTime = 0

    const makeSnowflake = (boosted = false) => {
      const depth = 0.35 + Math.random() * 1.15
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        depth,
        radius: (0.65 + Math.random() * 2.25) * depth,
        speed: (0.38 + Math.random() * 1.15) * depth,
        drift: (Math.random() - 0.5) * 0.4,
        sway: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.012,
        alpha: 0.35 + Math.random() * 0.5,
        boosted,
        life: boosted ? 300 + Math.random() * 70 : Infinity,
        burstVelocityX: 0,
        burstVelocityY: 0,
      }
    }

    const drawSnowflake = (flake) => {
      const radius = flake.radius
      context.save()
      context.translate(flake.x, flake.y)
      context.rotate(flake.rotation)
      context.globalAlpha = flake.alpha
      context.strokeStyle = '#f4f8ff'
      context.fillStyle = '#f4f8ff'
      context.lineWidth = Math.max(0.55, radius * 0.24)
      context.lineCap = 'round'
      context.shadowColor = '#dcecff'
      context.shadowBlur = radius > 2.2 ? 8 : 3

      if (radius < 1.25) {
        context.beginPath()
        context.arc(0, 0, radius, 0, Math.PI * 2)
        context.fill()
      } else {
        for (let arm = 0; arm < 6; arm += 1) {
          const angle = (Math.PI * 2 * arm) / 6
          const endX = Math.cos(angle) * radius
          const endY = Math.sin(angle) * radius
          context.beginPath()
          context.moveTo(0, 0)
          context.lineTo(endX, endY)
          context.stroke()

          if (radius > 2.1) {
            const branchStart = 0.58
            const branchLength = radius * 0.38
            for (const direction of [-1, 1]) {
              const branchAngle = angle + direction * 0.78
              context.beginPath()
              context.moveTo(
                Math.cos(angle) * radius * branchStart,
                Math.sin(angle) * radius * branchStart,
              )
              context.lineTo(
                Math.cos(angle) * radius * branchStart + Math.cos(branchAngle) * branchLength,
                Math.sin(angle) * radius * branchStart + Math.sin(branchAngle) * branchLength,
              )
              context.stroke()
            }
          }
        }
      }

      context.restore()
    }

    resize()
    const baseCount = width < 768 ? 76 : 148
    for (let i = 0; i < baseCount; i += 1) {
      particles.push(makeSnowflake())
    }
    particles.sort((first, second) => first.depth - second.depth)

    const onSnowBoost = () => {
      const originX = width / 2
      const originY = height / 2
      const extraCount = width < 768 ? 24 : 38
      for (let i = 0; i < extraCount; i += 1) {
        const flake = makeSnowflake(true)
        const angle = Math.random() * Math.PI * 2
        const speed = 1.2 + Math.random() * 2.8
        flake.radius = Math.max(flake.radius * 2.2, 2.5)
        flake.x = originX
        flake.y = originY
        flake.burstVelocityX = Math.cos(angle) * speed
        flake.burstVelocityY = Math.sin(angle) * speed - 0.8
        flake.life = 38 + Math.random() * 24
        particles.push(flake)
      }
      particles.sort((first, second) => first.depth - second.depth)
    }

    const drawSnow = (time) => {
      if (document.hidden) return
      const delta = previousTime ? Math.min((time - previousTime) / 16.67, 2) : 1
      previousTime = time
      const wind = Math.sin(time * 0.00028) * 0.42
        + Math.sin(time * 0.00073) * 0.12
      context.clearRect(0, 0, width, height)

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const flake = particles[i]
        flake.rotation += flake.rotationSpeed * delta
        if (flake.boosted) {
          flake.x += flake.burstVelocityX * delta
          flake.y += flake.burstVelocityY * delta
          flake.burstVelocityX *= 0.98
          flake.burstVelocityY += 0.08 * delta
          flake.life -= delta
        } else {
          flake.sway += 0.012 * delta
          flake.x += (wind * flake.depth + flake.drift + Math.sin(flake.sway) * 0.16) * delta
          flake.y += flake.speed * delta
        }

        if (flake.y > height + 12 || flake.x < -12 || flake.x > width + 12 || flake.life <= 0) {
          if (flake.boosted) {
            particles.splice(i, 1)
          } else {
            flake.y = -10
            flake.x = Math.random() * width
          }
          continue
        }
      }

      for (const flake of particles) drawSnowflake(flake)
      frame = window.requestAnimationFrame(drawSnow)
    }

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame)
        previousTime = 0
      } else {
        frame = window.requestAnimationFrame(drawSnow)
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('portfolio-alive-snow-boost', onSnowBoost)
    document.addEventListener('visibilitychange', handleVisibility)
    frame = window.requestAnimationFrame(drawSnow)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('portfolio-alive-snow-boost', onSnowBoost)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [activeId, preferences.animations, shouldReduceMotion])

  const isActive = Boolean(
    ['christmas', 'poson'].includes(activeId) && preferences.animations && !shouldReduceMotion,
  )
  return (
    <canvas
      ref={canvasRef}
      className={`seasonal-effects${activeId === 'christmas' ? ' seasonal-effects--christmas' : ''}${isActive ? '' : ' seasonal-effects--inactive'}`}
      aria-hidden="true"
    />
  )
}
