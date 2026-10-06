import { useSettings } from '../../features/store/store.store'
import { useT } from '../../i18n/useT'

export default function AnnouncementBar() {
  const { tx } = useT()
  const settings = useSettings()
  const announcement = tx(settings, 'announcement')
  if (!announcement) return null

  return (
    <div className="bg-lime text-ink text-center font-heavy font-black italic uppercase text-xs md:text-sm px-4 py-2">
      {announcement}
    </div>
  )
}
