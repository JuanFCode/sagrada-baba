import { useSettings } from '../../features/store/store.store'

export default function AnnouncementBar() {
  const { announcement } = useSettings()
  if (!announcement) return null

  return (
    <div className="bg-brasa text-void text-center font-impact tracking-widest text-xs md:text-sm px-4 py-2">
      {announcement}
    </div>
  )
}
