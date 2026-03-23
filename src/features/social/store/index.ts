// ─── Social Store (Jotai + jotai-tanstack-query) ───

import { atom } from 'jotai'
import { atomWithQuery } from 'jotai-tanstack-query'
import { fetchPosts, fetchPost, fetchPostComments, fetchUsers, fetchUser, fetchUserPosts } from '../api'

// ─── Feed ───

export const feedPostsAtom = atomWithQuery(() => ({
  queryKey: ['social-posts'],
  queryFn: () => fetchPosts({ limit: 12 }),
}))

export const feedUsersAtom = atomWithQuery(() => ({
  queryKey: ['social-users-feed'],
  queryFn: () => fetchUsers({ limit: 15, select: 'id,firstName,lastName,image,username' }),
}))

// ─── Explore ───

export const explorePostsAtom = atomWithQuery(() => ({
  queryKey: ['social-explore'],
  queryFn: () => fetchPosts({ limit: 24 }),
}))

// ─── Reels ───

export const reelsPostsAtom = atomWithQuery(() => ({
  queryKey: ['social-reels'],
  queryFn: () => fetchPosts({ limit: 8, skip: 12 }),
}))

export const reelsUsersAtom = atomWithQuery(() => ({
  queryKey: ['social-users-reels'],
  queryFn: () => fetchUsers({ limit: 20, select: 'id,firstName,image,username' }),
}))

// ─── Post Detail ───

export const postIdAtom = atom(1)

export const postDetailAtom = atomWithQuery((get) => ({
  queryKey: ['social-post', get(postIdAtom)],
  queryFn: () => fetchPost(get(postIdAtom)),
}))

export const postCommentsAtom = atomWithQuery((get) => ({
  queryKey: ['social-comments', get(postIdAtom)],
  queryFn: () => fetchPostComments(get(postIdAtom)),
}))

// ─── Profile ───

export const profileAtom = atomWithQuery(() => ({
  queryKey: ['social-profile'],
  queryFn: () => fetchUser(1),
}))

export const profilePostsAtom = atomWithQuery(() => ({
  queryKey: ['social-user-posts'],
  queryFn: () => fetchUserPosts(1),
}))
