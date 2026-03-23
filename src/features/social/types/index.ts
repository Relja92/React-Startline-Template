// ─── Social Feature Types ───

export interface SocialPost {
  id: number
  title: string
  body: string
  tags: string[]
  reactions: { likes: number; dislikes: number }
  views: number
  userId: number
}

export interface SocialUser {
  id: number
  firstName: string
  lastName: string
  image: string
  username: string
  email?: string
  company?: { name: string }
}

export interface SocialComment {
  id: number
  body: string
  user: {
    id: number
    username: string
    fullName: string
  }
}
