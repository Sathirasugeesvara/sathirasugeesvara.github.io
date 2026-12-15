import { useEffect, useRef } from 'react'

export default function ComputerCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!pointerQuery.matches || motionQuery.matches) return

    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const pointer = { x: width / 2, y: height / 2, prevX: width / 2, prevY: height / 2, visible: false }
    const computer = { x: pointer.x, y: pointer.y, angle: 0, scale: 1, opacity: 0 }
    const codeParticles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      life: number
      maxLife: number
      text: string
      color: string
      size: number
    }> = []
    const shockwaves: Array<{ x: number; y: number; radius: number; alpha: number }> = []
    let lastTrailTime = 0
    let reaction: { type: 'shake' | 'flip'; start: number } | null = null
    let isHoveringInteractive = false
    let frame = 0
    let lastFrameTime = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerMove = (event: PointerEvent) => {
      const wasVisible = pointer.visible
      const distance = Math.hypot(event.clientX - pointer.prevX, event.clientY - pointer.prevY)
      if (wasVisible && distance > 0 && performance.now() - lastTrailTime > 25) {
        const symbols = ['01', '</>', '{ }', '0x']
        codeParticles.push({
          x: pointer.x,
          y: pointer.y,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -0.5 - Math.random() * 1.2,
          life: 0,
          maxLife: 90 + Math.random() * 30,
          text: symbols[Math.floor(Math.random() * symbols.length)],
          color: Math.random() > 0.5 ? '#5FE1DB' : '#60A5FA',
          size: 10 + Math.random() * 3,
        })
        if (codeParticles.length > 32) codeParticles.shift()
        lastTrailTime = performance.now()
      }
      pointer.prevX = event.clientX
      pointer.prevY = event.clientY
      pointer.x = event.clientX
      pointer.y = event.clientY
      if (!wasVisible) {
        computer.x = pointer.x - 20
        computer.y = pointer.y + 16
      }
      pointer.visible = true
    }
    const onPointerLeave = () => {
      pointer.visible = false
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      const now = performance.now()
      const target = event.target
      const clickedButton = target instanceof Element && Boolean(target.closest('button'))

      shockwaves.push({ x: event.clientX, y: event.clientY, radius: 3, alpha: 0.85 })
      const burstCount = 16
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + Math.random() * 0.3
        const speed = 1.2 + Math.random() * 2.4
        const symbols = ['</>', '{ }', '01', '0x']
        codeParticles.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 45 + Math.random() * 25,
          text: i % 2 ? symbols[Math.floor(Math.random() * symbols.length)] : '✦',
          color: i % 2 ? '#5FE1DB' : '#A5F3FC',
          size: 8 + Math.random() * 5,
        })
      }
      if (codeParticles.length > 32) codeParticles.splice(0, codeParticles.length - 32)
      reaction = { type: clickedButton ? 'shake' : 'flip', start: now }
    }
    const onPointerOver = (event: PointerEvent) => {
      const target = event.target
      isHoveringInteractive = target instanceof Element && Boolean(
        target.closest('a, button, [role="button"], input, textarea, select, [tabindex="0"]')
      )
    }

    const roundedRect = (x: number, y: number, w: number, h: number, radius: number) => {
      context.beginPath()
      context.roundRect(x, y, w, h, radius)
    }

    const draw = (time: number) => {
      if (document.hidden) {
        frame = 0
        return
      }
      if (time - lastFrameTime < 16.67) {
        frame = window.requestAnimationFrame(draw)
        return
      }
      lastFrameTime = time
      frame = window.requestAnimationFrame(draw)
      context.clearRect(0, 0, width, height)

      for (let i = codeParticles.length - 1; i >= 0; i--) {
        const particle = codeParticles[i]
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy -= 0.012
        particle.life += 1
        const progress = particle.life / particle.maxLife
        const alpha = Math.max(0, Math.min(1, progress * 5, (1 - progress) * 2))
        context.globalAlpha = alpha
        context.shadowColor = particle.color
        context.shadowBlur = 9
        context.fillStyle = particle.color
        context.font = `bold ${particle.size}px Consolas, monospace`
        context.fillText(particle.text, particle.x, particle.y)
        if (alpha <= 0) codeParticles.splice(i, 1)
      }
      context.globalAlpha = 1
      context.shadowBlur = 0

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const wave = shockwaves[i]
        wave.radius += 3
        wave.alpha -= 0.035
        context.beginPath()
        context.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2)
        context.strokeStyle = `rgba(95, 225, 219, ${Math.max(0, wave.alpha)})`
        context.lineWidth = 2
        context.shadowColor = '#35C7C1'
        context.shadowBlur = 12
        context.stroke()
        if (wave.alpha <= 0) shockwaves.splice(i, 1)
      }
      context.globalAlpha = 1
      context.shadowBlur = 0
      computer.opacity += ((pointer.visible ? 1 : 0) - computer.opacity) * 0.13
      if (computer.opacity < 0.01) return

      let dx = 0
      if (pointer.visible) {
        const targetX = pointer.x - 20
        const targetY = pointer.y + 16
        dx = targetX - computer.x
        const dy = targetY - computer.y
        computer.x += dx * 0.14
        computer.y += dy * 0.14
      }
      computer.angle += (Math.max(-0.2, Math.min(0.2, dx * 0.008)) - computer.angle) * 0.12
      computer.scale += (1 - computer.scale) * 0.18

      let reactionRotation = 0
      let reactionScale = 1
      let reactionFlip = 1
      if (reaction) {
        const duration = reaction.type === 'shake' ? 480 : 650
        const progress = Math.min(1, (time - reaction.start) / duration)
        if (reaction.type === 'shake') {
          reactionRotation = Math.sin(progress * Math.PI * 10) * 0.22 * (1 - progress)
          reactionScale = 1 + Math.sin(progress * Math.PI * 4) * 0.08
        } else {
          reactionFlip = Math.cos(progress * Math.PI * 2)
          reactionScale = 1 + Math.sin(progress * Math.PI) * 0.12
        }
        if (progress >= 1) reaction = null
      }

      const bob = Math.sin(time * 0.0028) * 2
      context.save()
      context.globalAlpha = computer.opacity
      context.translate(computer.x, computer.y + bob)
      context.rotate(computer.angle + reactionRotation)
      context.scale(computer.scale * reactionScale * reactionFlip, computer.scale * reactionScale)

      context.shadowColor = '#35C7C1'
      context.shadowBlur = isHoveringInteractive ? 32 : 22
      roundedRect(-19, -21, 38, 28, 5)
      context.fillStyle = '#0D2029'
      context.fill()
      context.lineWidth = 1.5
      context.strokeStyle = '#5FE1DB'
      context.stroke()

      context.shadowBlur = 10
      roundedRect(-15, -17, 30, 20, 2.5)
      context.fillStyle = isHoveringInteractive ? '#16434B' : '#102D39'
      context.fill()

      const pulse = 0.7 + Math.sin(time * 0.004) * 0.2
      context.globalAlpha = pulse
      context.fillStyle = '#5FE1DB'
      context.font = 'bold 7px Consolas, monospace'
      context.fillText(isHoveringInteractive ? '>>' : '</>', -10, -5)
      context.globalAlpha = 1

      context.shadowBlur = 8
      context.strokeStyle = '#65D9E5'
      context.lineWidth = 2
      context.beginPath()
      context.moveTo(-3, 7)
      context.lineTo(-5, 12)
      context.lineTo(5, 12)
      context.lineTo(3, 7)
      context.stroke()

      roundedRect(-10, 12, 20, 3, 1.5)
      context.fillStyle = '#A5F3FC'
      context.fill()

      context.globalAlpha = 0.85
      context.font = 'bold 8px Consolas, monospace'
      context.fillStyle = '#A5F3FC'
      context.fillText('01', 15, -12 + Math.sin(time * 0.003) * 2)
      context.fillStyle = '#60A5FA'
      context.fillText('{ }', -27, 8 - Math.sin(time * 0.0025) * 2)

      context.restore()
    }

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frame)
        frame = 0
      } else if (!frame) {
        lastFrameTime = 0
        frame = window.requestAnimationFrame(draw)
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave, { passive: true })
    document.addEventListener('pointerover', onPointerOver, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    frame = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 h-full w-full select-none"
      aria-hidden="true"
    />
  )
}
