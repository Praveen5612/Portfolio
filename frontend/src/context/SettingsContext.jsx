import { createContext, useContext, useState, useEffect } from 'react'
import { settingsApi } from '../services/settings.api.js'
import { readCache, writeCache } from '../hooks/usePublicData.js'
import snapshot from '../data/snapshot.json'

const SettingsContext = createContext({ settings: snapshot.settings, socialLinks: snapshot.socialLinks, loaded: false })

/**
 * Site settings start from real values (last copy seen by this browser, else the build-time
 * snapshot), so the name, hero and contact details never flash placeholders while loading.
 */
export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => ({ ...snapshot.settings, ...readCache('settings') }))
  const [socialLinks, setSocialLinks] = useState(() => readCache('socialLinks') ?? snapshot.socialLinks)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    Promise.all([settingsApi.getPublic().catch(() => null), settingsApi.getSocialLinks().catch(() => null)]).then(([s, l]) => {
      if (s?.data) {
        const next = { ...snapshot.settings, ...s.data }
        setSettings(next)
        writeCache('settings', next)
      }
      if (Array.isArray(l?.data)) {
        setSocialLinks(l.data)
        writeCache('socialLinks', l.data)
      }
      setLoaded(true)
    })
  }, [])

  return <SettingsContext.Provider value={{ settings, socialLinks, loaded }}>{children}</SettingsContext.Provider>
}

export const useSettings = () => useContext(SettingsContext)
