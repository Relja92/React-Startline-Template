import { useState } from 'react'
import { Avatar, Input } from '@/components/ui'
import { cn } from '@/lib/cn'

const conversations = [
  { id: 1, name: 'Alex Johnson', username: 'alex_j', lastMsg: 'That sounds great! Let me know when you\'re free 🙌', time: '2m', unread: 2, online: true },
  { id: 2, name: 'Sarah Chen', username: 'sarah_c', lastMsg: 'Just posted a new reel, check it out!', time: '15m', unread: 0, online: true },
  { id: 3, name: 'Mike Ross', username: 'mike_r', lastMsg: 'Thanks for the follow back!', time: '1h', unread: 1, online: false },
  { id: 4, name: 'Emma Wilson', username: 'emma_w', lastMsg: 'Love your latest photo ❤️', time: '3h', unread: 0, online: false },
  { id: 5, name: 'James Lee', username: 'james_l', lastMsg: 'Are you going to the event on Saturday?', time: '1d', unread: 0, online: true },
  { id: 6, name: 'Sofia Rodriguez', username: 'sofia_r', lastMsg: 'Sent you a post', time: '2d', unread: 0, online: false },
]

const messages = [
  { id: 1, from: 'them', text: 'Hey! Love your latest work 🔥', time: '10:30 AM' },
  { id: 2, from: 'me', text: 'Thank you so much! Means a lot 🙏', time: '10:32 AM' },
  { id: 3, from: 'them', text: 'We should collaborate sometime. I have some ideas for a project.', time: '10:33 AM' },
  { id: 4, from: 'me', text: 'That sounds great! Let me know when you\'re free', time: '10:35 AM' },
  { id: 5, from: 'them', text: 'That sounds great! Let me know when you\'re free 🙌', time: '10:36 AM' },
]

export default function SocialMessages() {
  const [activeChat, setActiveChat] = useState(1)
  const [newMsg, setNewMsg] = useState('')

  const activeConvo = conversations.find((c) => c.id === activeChat)

  return (
    <div className="flex h-full">
      {/* Conversation list */}
      <div className="w-full sm:w-[320px] border-r border-border flex flex-col flex-shrink-0">
        <div className="p-(--space-3) border-b border-border">
          <h2 className="text-(length:--font-size-body-xs) font-semibold text-primary">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveChat(c.id)}
              className={cn(
                'w-full flex items-center gap-3 px-(--space-4) py-(--space-3) text-left transition-colors',
                activeChat === c.id ? 'bg-brand-soft' : 'hover:bg-(--color-bg-hover)'
              )}
            >
              <div className="relative flex-shrink-0">
                <Avatar name={c.name} size="md" color="brand" />
                {c.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border-2 border-(--color-bg)" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-(length:--font-size-small) font-semibold text-primary truncate">{c.name}</span>
                  <span className="text-(length:--font-size-micro) text-muted flex-shrink-0">{c.time}</span>
                </div>
                <p className="text-(length:--font-size-small) text-secondary truncate">{c.lastMsg}</p>
              </div>
              {c.unread > 0 && (
                <span className="w-5 h-5 bg-brand text-white text-(length:--font-size-micro) font-bold rounded-full flex items-center justify-center flex-shrink-0">{c.unread}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="hidden sm:flex flex-1 flex-col">
        {/* Chat header */}
        <div className="flex items-center gap-3 px-(--space-4) py-(--space-3) border-b border-border">
          <Avatar name={activeConvo?.name ?? ''} size="sm" color="brand" status={activeConvo?.online ? 'online' : 'offline'} />
          <div>
            <div className="text-(length:--font-size-small) font-semibold text-primary">{activeConvo?.name}</div>
            <div className="text-(length:--font-size-micro) text-muted">{activeConvo?.online ? 'Active now' : 'Last active recently'}</div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-(--space-4) space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={cn('flex', msg.from === 'me' ? 'justify-end' : 'justify-start')}>
              <div className={cn(
                'max-w-[70%] px-(--space-3) py-(--space-2) rounded-(--radius-card)',
                msg.from === 'me' ? 'bg-brand text-white' : 'bg-(--color-bg-alt) text-primary border border-border'
              )}>
                <p className="text-(length:--font-size-small)">{msg.text}</p>
                <p className={cn('text-(length:--font-size-micro) mt-1', msg.from === 'me' ? 'text-white/60' : 'text-muted')}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-(--space-4) py-(--space-3) border-t border-border">
          <Input
            placeholder="Message..."
            value={newMsg}
            onChange={(e) => setNewMsg(e.currentTarget.value)}
            className="flex-1"
          />
          <button className="text-xl" disabled={!newMsg.trim()} aria-label="Send message">📤</button>
        </div>
      </div>
    </div>
  )
}
