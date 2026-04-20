import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { createStorage } from '@/utils/storage'
// import { getApiV10PublicSiteSettings } from '@/api/endpoints/public'

// Types
export interface SiteSettings {
  contact_address: string | null
  contact_email: string | null
  contact_phone: string | null
  counter_ceos: string | null
  counter_cohorts: string | null
  counter_community: string | null
  counter_members: string | null
  counter_months: string | null
  opening_date: string | null
  registration_end: string | null
  registration_qr: string | null
  registration_start: string | null
  registration_url: string | null
  registration_setting: string | null
  site_favicon: string | null
  site_logo: string | null
  site_name: string | null
  site_og_image: string | null
  seo_description: string | null
  seo_title: string | null
  facebook_url: string | null
  youtube_url: string | null
  zalo_url: string | null
}

// States
interface States {
  settings: SiteSettings | null
  isLoading: boolean
  error: string | null
  lastFetched: number | null
}

// Actions
interface Actions {
  fetchSettings: () => Promise<void>
  setSettings: (settings: Partial<SiteSettings>) => void
  clearCache: () => void
  resetStore: () => void
}

// Store type
export type SiteSettingsStore = States & Actions

export const siteSettingsStoreName = 'site-settings-store'

// Constants
const INITIAL_STATES: States = {
  settings: null,
  isLoading: false,
  error: null,
  lastFetched: null
}


// Store version - increment this to invalidate all cached data
const STORE_VERSION = 3

// Create store
const useSiteSettingsStore = create<SiteSettingsStore>()(
  devtools(
    persist(
      (set) => ({
        // States
        ...INITIAL_STATES,

        // Actions
        fetchSettings: async () => {
          // Static version: No-op. Settings are managed via static config.
          set({ isLoading: false, error: null })
        },

        setSettings: (newSettings) => {
          set((state) => ({
            settings: state.settings 
              ? { ...state.settings, ...newSettings }
              : newSettings as SiteSettings
          }))
        },

        clearCache: () => {
          set({ lastFetched: null })
        },

        resetStore: () => set({ ...INITIAL_STATES })
      }),
      {
        name: siteSettingsStoreName,
        storage: createStorage<SiteSettingsStore>(),
        version: STORE_VERSION,
        migrate: (persistedState: unknown, version: number) => {
          // If version doesn't match, reset to initial state
          if (version !== STORE_VERSION) {
            return INITIAL_STATES as SiteSettingsStore
          }
          return persistedState as SiteSettingsStore
        }
      }
    )
  )
)

export default useSiteSettingsStore
