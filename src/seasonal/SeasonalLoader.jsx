import { useSeasonalTheme } from './SeasonalProvider'

export default function SeasonalLoader() {
  const { activeId, activeConfig } = useSeasonalTheme()
  if (!activeConfig) return null

  return (
    <div className="seasonal-loader" role="status" aria-label={activeConfig.loaderText}>
      <div className={`seasonal-loader__mark seasonal-loader__mark--${activeId}`} aria-hidden="true">
        {activeId === 'christmas' ? (
          <>
            <span className="seasonal-loader__snowflake">❄</span>
            <span className="seasonal-loader__tree">🎄</span>
          </>
        ) : activeId === 'new-year' ? (
          <span className="seasonal-loader__new-year">
            01:01
          </span>
        ) : (
          <span className={`seasonal-loader__symbol seasonal-loader__symbol--${activeId}`}>
            {activeId === 'birthday' ? '🎂' : activeId === 'halloween' ? '🎃' : activeConfig.emoji}
          </span>
        )}
      </div>
      <p className="seasonal-loader__text">{activeConfig.loaderText}</p>
    </div>
  )
}
