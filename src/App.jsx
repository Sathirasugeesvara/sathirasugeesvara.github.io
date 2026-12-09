import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import SectionIndex from './components/SectionIndex'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import ComputerCursor from './components/ComputerCursor'
import NotFound from './components/NotFound'
import CvDownloadOverlay from './components/CvDownloadOverlay'
import profile from './data/profile'
import SeasonalEffects from './seasonal/SeasonalEffects'
import FestivalController from './seasonal/FestivalController'
import EasterEggs from './seasonal/EasterEggs'

const MIN_CV_DOWNLOAD_ANIMATION_TIME = 1000

export default function App() {
  const [cvDownload, setCvDownload] = useState(null)
  const [festivalSettingsOpen, setFestivalSettingsOpen] = useState(false)
  const isDownloadingCv = useRef(false)
  const isNotFound = window.location.pathname !== '/' && window.location.pathname !== '/index.html'

  const downloadCv = () => {
    if (isDownloadingCv.current) return

    isDownloadingCv.current = true
    const startedAt = Date.now()
    window.setTimeout(() => {
      setCvDownload((current) => (
        current && current.status !== 'downloading'
          ? current
          : { status: 'downloading', progress: null }
      ))
    }, 0)

    void (async () => {
      try {
        const response = await fetch(profile.resumeUrl)
        if (!response.ok) throw new Error(`CV download failed: ${response.status}`)

        const contentLength = Number(response.headers.get('content-length'))
        const totalBytes = Number.isFinite(contentLength) && contentLength > 0
          ? contentLength
          : null
        const reader = response.body?.getReader()

        if (reader) {
          let receivedBytes = 0

          while (true) {
            const { done, value } = await reader.read()
            if (done) break

            receivedBytes += value.byteLength

            if (totalBytes) {
              const progress = Math.min(Math.floor((receivedBytes / totalBytes) * 100), 99)
              setCvDownload({ status: 'downloading', progress })
            }
          }
        } else {
          await response.blob()
        }

        const remainingAnimationTime = Math.max(
          0,
          MIN_CV_DOWNLOAD_ANIMATION_TIME - (Date.now() - startedAt),
        )
        if (remainingAnimationTime > 0) {
          await new Promise((resolve) => window.setTimeout(resolve, remainingAnimationTime))
        }

        setCvDownload({ status: 'complete', progress: 100 })
        window.setTimeout(() => {
          setCvDownload(null)
          isDownloadingCv.current = false
        }, 1000)
      } catch {
        setCvDownload({ status: 'error', progress: null })
        isDownloadingCv.current = false
      }
    })()
  }

  return (
    <div className="min-h-screen bg-base">
      <PageLoader />
      <SeasonalEffects />
      <FestivalController
        open={festivalSettingsOpen}
        onOpenChange={setFestivalSettingsOpen}
      />
      <EasterEggs />
      <ComputerCursor />
      <AnimatePresence>
        {cvDownload && (
          <CvDownloadOverlay
            key="cv-download"
            status={cvDownload.status}
            progress={cvDownload.progress}
            onClose={() => setCvDownload(null)}
          />
        )}
      </AnimatePresence>
      {isNotFound ? (
        <NotFound />
      ) : (
        <>
          <Navbar
            onDownloadCv={downloadCv}
            onToggleSettings={() => setFestivalSettingsOpen((current) => !current)}
            settingsOpen={festivalSettingsOpen}
          />
          <SectionIndex />
          <main>
            <Hero onDownloadCv={downloadCv} />
            <About />
            <Projects />
            <Skills />
            <Journey />
            <Contact />
          </main>
          <Footer onDownloadCv={downloadCv} />
        </>
      )}
    </div>
  )
}
