// ─── Social Hooks ───

import { useAtom, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import {
  feedPostsAtom, feedUsersAtom,
  explorePostsAtom,
  reelsPostsAtom, reelsUsersAtom,
  postIdAtom, postDetailAtom, postCommentsAtom,
  profileAtom, profilePostsAtom,
} from '../store'

/** Feed posts + users for stories/avatars */
export function useFeed() {
  const [{ data: posts, isPending, isError }] = useAtom(feedPostsAtom)
  const [{ data: users }] = useAtom(feedUsersAtom)
  return { posts, users, isLoading: isPending, isError }
}

/** Explore grid posts */
export function useExplore() {
  const [{ data: posts, isPending, isError }] = useAtom(explorePostsAtom)
  return { posts, isLoading: isPending, isError }
}

/** Reels posts + users */
export function useReels() {
  const [{ data: reels, isPending, isError }] = useAtom(reelsPostsAtom)
  const [{ data: users }] = useAtom(reelsUsersAtom)
  return { reels, users, isLoading: isPending, isError }
}

/** Single post detail + comments, synced to URL param */
export function usePostDetail(id: string | undefined) {
  const setPostId = useSetAtom(postIdAtom)
  const [{ data: post, isPending, isError }] = useAtom(postDetailAtom)
  const [{ data: comments }] = useAtom(postCommentsAtom)

  useEffect(() => {
    if (id) setPostId(Number(id))
  }, [id, setPostId])

  return { post, comments, isLoading: isPending, isError }
}

/** Current user profile + their posts */
export function useProfile() {
  const [{ data: user, isPending, isError }] = useAtom(profileAtom)
  const [{ data: posts }] = useAtom(profilePostsAtom)
  return { user, posts, isLoading: isPending, isError }
}
