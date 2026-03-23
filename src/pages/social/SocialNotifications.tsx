import { Avatar, Badge } from '@/components/ui'

const notifications = [
  { id: 1, type: 'like', user: 'alex_j', text: 'liked your photo', time: '2m', read: false },
  { id: 2, type: 'follow', user: 'sarah_c', text: 'started following you', time: '15m', read: false },
  { id: 3, type: 'comment', user: 'mike_r', text: 'commented: "Amazing shot! 🔥"', time: '1h', read: false },
  { id: 4, type: 'like', user: 'emma_w', text: 'liked your reel', time: '2h', read: true },
  { id: 5, type: 'mention', user: 'james_l', text: 'mentioned you in a comment', time: '3h', read: true },
  { id: 6, type: 'follow', user: 'sofia_r', text: 'started following you', time: '5h', read: true },
  { id: 7, type: 'like', user: 'david_k', text: 'and 12 others liked your post', time: '1d', read: true },
  { id: 8, type: 'comment', user: 'lisa_w', text: 'commented: "Love this! Where is this?"', time: '1d', read: true },
  { id: 9, type: 'follow', user: 'tom_b', text: 'started following you', time: '2d', read: true },
  { id: 10, type: 'mention', user: 'anna_m', text: 'mentioned you in their story', time: '3d', read: true },
]

const icons: Record<string, string> = { like: '❤️', follow: '👤', comment: '💬', mention: '📢' }

export default function SocialNotifications() {
  const unread = notifications.filter((n) => !n.read)
  const earlier = notifications.filter((n) => n.read)

  return (
    <div className="max-w-xl mx-auto p-(--space-4) lg:p-(--space-6)">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-(length:--font-size-card-title-lg) font-bold text-primary">Notifications</h1>
        {unread.length > 0 && <Badge color="brand" size="sm">{unread.length} new</Badge>}
      </div>

      {/* New */}
      {unread.length > 0 && (
        <div className="mb-6">
          <h3 className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-3">New</h3>
          <div className="space-y-1">
            {unread.map((n) => (
              <div key={n.id} className="flex items-center gap-3 px-(--space-3) py-(--space-2-5) rounded-lg bg-brand-soft/30">
                <span className="text-lg w-6 text-center">{icons[n.type]}</span>
                <Avatar name={n.user} size="sm" color="brand" />
                <div className="flex-1 min-w-0">
                  <p className="text-(length:--font-size-small) text-primary">
                    <span className="font-semibold">{n.user}</span>{' '}{n.text}
                  </p>
                </div>
                <span className="text-(length:--font-size-micro) text-muted flex-shrink-0">{n.time}</span>
                <div className="w-2 h-2 rounded-full bg-brand flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Earlier */}
      <div>
        <h3 className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-3">Earlier</h3>
        <div className="space-y-1">
          {earlier.map((n) => (
            <div key={n.id} className="flex items-center gap-3 px-(--space-3) py-(--space-2-5) rounded-lg hover:bg-(--color-bg-hover) transition-colors">
              <span className="text-lg w-6 text-center">{icons[n.type]}</span>
              <Avatar name={n.user} size="sm" color="neutral" />
              <div className="flex-1 min-w-0">
                <p className="text-(length:--font-size-small) text-secondary">
                  <span className="font-semibold text-primary">{n.user}</span>{' '}{n.text}
                </p>
              </div>
              <span className="text-(length:--font-size-micro) text-muted flex-shrink-0">{n.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
