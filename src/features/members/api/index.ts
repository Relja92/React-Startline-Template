// ─── Members API Layer ───
// Calls DummyJSON /users via the shared Axios client.
// Swap this file's internals when connecting a real backend.

import { api } from '@startline/shared'
import type { DummyJsonUsersResponse, DummyJsonUser, Member, CreateMemberPayload } from '../types'

function toMember(u: DummyJsonUser): Member {
  return {
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    email: u.email,
    image: u.image,
    company: u.company.name,
    department: u.company.department,
    role: u.role,
    age: u.age,
  }
}

export async function fetchMembers(params: { search: string; limit: number; skip: number }) {
  const endpoint = params.search ? '/users/search' : '/users'
  const queryParams = params.search
    ? { q: params.search, limit: params.limit, skip: params.skip }
    : { limit: params.limit, skip: params.skip }

  const { data } = await api.get<DummyJsonUsersResponse>(endpoint, { params: queryParams })
  return { members: data.users.map(toMember), total: data.total }
}

export async function createMember(payload: CreateMemberPayload) {
  const { data } = await api.post<DummyJsonUser>('/users/add', payload)
  return toMember(data)
}

export async function deleteMember(id: number) {
  const { data } = await api.delete<DummyJsonUser>(`/users/${id}`)
  return toMember(data)
}
