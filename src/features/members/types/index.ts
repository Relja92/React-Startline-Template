// ─── Members Feature Types ───
// Maps to DummyJSON /users endpoint.

export interface DummyJsonUser {
  id: number
  firstName: string
  lastName: string
  email: string
  image: string
  company: { name: string; title: string; department: string }
  role: string
  age: number
}

export interface DummyJsonUsersResponse {
  users: DummyJsonUser[]
  total: number
  skip: number
  limit: number
}

export interface Member {
  id: number
  name: string
  email: string
  image: string
  company: string
  department: string
  role: string
  age: number
}

export interface MemberFilters {
  search: string
  limit: number
  skip: number
}

export interface CreateMemberPayload {
  firstName: string
  lastName: string
  email: string
  age: number
}
