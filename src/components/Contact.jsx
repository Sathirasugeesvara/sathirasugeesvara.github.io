import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import profile from '../data/profile'
import Reveal from './Reveal'

const fieldVariant = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08, ease: 'easeOut' },
  }),
}

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget

    if (!form.checkValidity()) {
      setStatus('invalid')
      form.querySelector(':invalid')?.focus()
      return
    }

    setStatus('sending')
    const formData = new FormData(form)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const subject = String(formData.get('subject') || '').trim()
    const message = String(formData.get('message') || '').trim()

    if (!name || !email || !subject || !message) {
      setStatus('invalid')
      return
    }

    fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        _subject: `Portfolio message: ${subject}`,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
      }),
    })
      .then(async (response) => {
        const result = await response.json().catch(() => null)
        if (!response.ok || result?.success === false) {
          throw new Error(result?.message || `Form submission failed: ${response.status}`)
        }
        setStatus('sent')
        form.reset()
      })
      .catch((error) => {
        console.error('Contact form submission failed:', error)
        setStatus('error')
      })
  }

  return (
    <section id="contact" className="pt-20 pb-10 md:py-28">
      <div className="section grid md:grid-cols-2 gap-12">
        <Reveal>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <p className="font-display text-xs tracking-widest text-ink uppercase">Contact</p>
              <span className="h-px w-10 bg-accent/50" />
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Let's build something.
            </h2>
            <p className="mt-4 text-ink-muted max-w-sm leading-relaxed">
              Open to internships, freelance work, or just a chat about a project idea. Reach out
              through the form or any of these:
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <a href={profile.socials.email} className="flex items-center gap-3 text-ink-muted hover:text-accent transition-colors">
                <HiOutlineMail className="text-lg" /> {profile.email}
              </a>
              <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink-muted hover:text-accent transition-colors">
                <FaGithub className="text-lg" /> GitHub
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink-muted hover:text-accent transition-colors">
                <FaLinkedin className="text-lg" /> LinkedIn
              </a>
              <a href={profile.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-ink-muted hover:text-accent transition-colors">
                <FaWhatsapp className="text-lg" /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          onChange={() => {
            if (status !== 'idle' && status !== 'sending') setStatus('idle')
          }}
          className="contact-form flex flex-col gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div custom={0} variants={fieldVariant} className="grid sm:grid-cols-2 gap-4">
            <input type="text" name="name" required placeholder="Your name" className="rounded-xl bg-base-panel border border-base-border px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-accent outline-none" />
            <input type="email" name="email" required placeholder="Your email" className="rounded-xl bg-base-panel border border-base-border px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-accent outline-none" />
          </motion.div>

          <motion.input custom={1} variants={fieldVariant} type="text" name="subject" required placeholder="Subject" className="rounded-xl bg-base-panel border border-base-border px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-accent outline-none" />

          <motion.textarea custom={2} variants={fieldVariant} name="message" required rows={5} placeholder="Your message" className="rounded-xl bg-base-panel border border-base-border px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-accent outline-none resize-none" />

          <motion.button
            custom={3}
            variants={fieldVariant}
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-accent px-6 py-3 font-display text-sm font-medium text-base hover:bg-accent-bright transition-colors active:scale-95 disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </motion.button>

          <div aria-live="polite">
            {status === 'sent' && (
              <p className="text-sm text-accent">Message sent — I'll get back to you soon.</p>
            )}
            {status === 'invalid' && (
              <p className="text-sm text-amber-300">
                Please complete all fields and enter a valid email address.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">
                Something went wrong.{' '}
                <a
                  href={profile.socials.email}
                  className="underline underline-offset-2 hover:text-red-300"
                >
                  Email me directly
                </a>{' '}
                instead.
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  )
}