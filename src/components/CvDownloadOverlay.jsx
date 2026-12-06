import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HiCheck, HiOutlineDownload } from 'react-icons/hi'

export default function CvDownloadOverlay({ status, progress, onClose }) {
  const isComplete = status === 'complete'
  const hasError = status === 'error'
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-download-title"
    >
      <div className="absolute inset-0 bg-[#07040f]/65 backdrop-blur-xl" />
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.34), transparent 58%)',
        }}
        animate={reduceMotion ? { opacity: 0.7 } : { opacity: [0.45, 0.8, 0.45], scale: [1, 1.12, 1] }}
        transition={{ duration: 4, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-violet-300/25 bg-[#100d1c]/95 p-7 text-center shadow-[0_25px_100px_rgba(124,58,237,0.35)] backdrop-blur-2xl sm:p-9"
        initial={{ opacity: 0, y: 20, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      >
        <motion.div
          className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"
          animate={reduceMotion ? { opacity: 0.6 } : { scale: [1, 1.25, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 3, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
        />

        <div className="relative mx-auto mb-6 grid h-20 w-20 place-items-center">
          {!isComplete && !hasError && (
            <>
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-violet-300/35"
                animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
                transition={{ duration: 12, repeat: reduceMotion ? 0 : Infinity, ease: 'linear' }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute inset-[6px] rounded-full border border-r-transparent border-t-fuchsia-300/70 border-b-transparent border-l-violet-200/50"
                animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
                transition={{ duration: 5, repeat: reduceMotion ? 0 : Infinity, ease: 'linear' }}
              />
            </>
          )}
          <motion.div
            className="grid h-14 w-14 place-items-center rounded-full border border-violet-200/20 bg-gradient-to-br from-violet-300/20 to-fuchsia-400/10 text-violet-100 shadow-[0_0_34px_rgba(139,92,246,0.28)]"
            animate={reduceMotion || isComplete || hasError ? { y: 0, scale: 1 } : { y: [0, -4, 0], scale: [1, 1.04, 1] }}
            transition={{ duration: 2.2, repeat: reduceMotion || isComplete || hasError ? 0 : Infinity, ease: 'easeInOut' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={status}
                initial={{ opacity: 0, scale: 0.65, rotate: -25 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.7, rotate: 25 }}
                transition={{ duration: 0.2 }}
              >
                {isComplete ? (
                  <HiCheck className="text-3xl" />
                ) : (
                  <HiOutlineDownload className="text-2xl" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>

        <h2 id="cv-download-title" className="relative font-display text-xl font-semibold text-white">
          {isComplete ? 'CV downloaded' : hasError ? 'Download failed' : 'Downloading your CV'}
        </h2>
        <p className="relative mt-2 min-h-6 text-sm text-violet-100/70" aria-live="polite">
          {isComplete
            ? 'Your file is ready.'
            : hasError
              ? 'We could not download your CV. Please check your connection and try again.'
              : progress === null
                ? 'Preparing your download…'
                : `${progress}% complete`}
        </p>

        {!hasError && (
          <div className="relative mt-7 text-left">
            <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-violet-100/50">
              <span>Transfer progress</span>
              <motion.span
                key={progress ?? 'loading'}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-violet-100/90"
              >
                {progress === null ? 'Live' : `${progress}%`}
              </motion.span>
            </div>
            <div
              className="h-2.5 overflow-hidden rounded-full border border-white/10 bg-white/[0.06] p-[1px]"
              role="progressbar"
              aria-label="CV download progress"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={progress ?? undefined}
              aria-valuetext={progress === null ? 'Download in progress' : `${progress}%`}
            >
              {progress === null ? (
                <motion.div
                  className="h-full w-2/5 rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-300 to-violet-200 shadow-[0_0_18px_rgba(167,139,250,0.8)]"
                  animate={reduceMotion ? { x: 0 } : { x: ['-110%', '250%'] }}
                  transition={{ duration: 1.15, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
                />
              ) : (
                <motion.div
                  className="relative h-full rounded-full bg-gradient-to-r from-violet-500 via-violet-300 to-fuchsia-200 shadow-[0_0_18px_rgba(167,139,250,0.8)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  {progress > 0 && (
                    <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.6)]" />
                  )}
                </motion.div>
              )}
            </div>
          </div>
        )}

        {hasError && (
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="relative mt-6 rounded-full border border-violet-300/40 px-5 py-2 text-sm text-violet-100 transition-colors hover:border-violet-200 hover:bg-violet-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            Close
          </button>
        )}
      </motion.div>
    </motion.div>
  )
}
