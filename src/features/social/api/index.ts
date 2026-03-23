// ─── Social API ───

import { api } from '@startline/shared'
import type { SocialPost, SocialUser, SocialComment } from '../types'

export async function fetchPosts(params: { limit: number; skip?: number }) {
  const { data } = await api.get<{ posts: SocialPost[] }>('/posts', { params })
  return data.posts
}

export async function fetchPost(id: number) {
  const { data } = await api.get<SocialPost>(`/posts/${id}`)
  return data
}

export async function fetchPostComments(postId: number) {
  const { data } = await api.get<{ comments: SocialComment[] }>(`/posts/${postId}/comments`)
  return data.comments
}

export async function fetchUsers(params: { limit: number; select?: string }) {
  const { data } = await api.get<{ users: SocialUser[] }>('/users', { params })
  return data.users
}

export async function fetchUser(id: number) {
  const { data } = await api.get<SocialUser>(`/users/${id}`)
  return data
}

export async function fetchUserPosts(userId: number) {
  const { data } = await api.get<{ posts: SocialPost[] }>(`/users/${userId}/posts`)
  return data.posts
}
