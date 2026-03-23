import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchMembers, createMember } from '../api'

// Mock the shared API client
vi.mock('@startline/shared', async () => {
  const actual = await vi.importActual('@startline/shared')
  return {
    ...actual,
    api: {
      get: vi.fn(),
      post: vi.fn(),
      delete: vi.fn(),
    },
  }
})

import { api } from '@startline/shared'

const mockApi = api as unknown as {
  get: ReturnType<typeof vi.fn>
  post: ReturnType<typeof vi.fn>
}

describe('Members API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fetches members from /users', async () => {
    mockApi.get.mockResolvedValue({
      data: {
        users: [
          { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@test.com', image: '', company: { name: 'Acme', title: '', department: 'Eng' }, role: 'admin', age: 30 },
        ],
        total: 1,
        skip: 0,
        limit: 10,
      },
    })

    const result = await fetchMembers({ search: '', limit: 10, skip: 0 })

    expect(mockApi.get).toHaveBeenCalledWith('/users', { params: { limit: 10, skip: 0 } })
    expect(result.members).toHaveLength(1)
    expect(result.members[0].name).toBe('John Doe')
    expect(result.total).toBe(1)
  })

  it('uses search endpoint when search query is provided', async () => {
    mockApi.get.mockResolvedValue({
      data: { users: [], total: 0, skip: 0, limit: 10 },
    })

    await fetchMembers({ search: 'john', limit: 10, skip: 0 })

    expect(mockApi.get).toHaveBeenCalledWith('/users/search', {
      params: { q: 'john', limit: 10, skip: 0 },
    })
  })

  it('normalizes DummyJSON user to Member shape', async () => {
    mockApi.get.mockResolvedValue({
      data: {
        users: [
          { id: 42, firstName: 'Jane', lastName: 'Smith', email: 'jane@test.com', image: 'https://img.test/42.jpg', company: { name: 'Globex', title: 'CTO', department: 'Engineering' }, role: 'moderator', age: 28 },
        ],
        total: 1,
      },
    })

    const result = await fetchMembers({ search: '', limit: 10, skip: 0 })
    const member = result.members[0]

    expect(member.id).toBe(42)
    expect(member.name).toBe('Jane Smith')
    expect(member.email).toBe('jane@test.com')
    expect(member.company).toBe('Globex')
    expect(member.department).toBe('Engineering')
    expect(member.role).toBe('moderator')
  })

  it('creates a member via POST /users/add', async () => {
    mockApi.post.mockResolvedValue({
      data: { id: 99, firstName: 'New', lastName: 'User', email: 'new@test.com', image: '', company: { name: '', title: '', department: '' }, role: 'user', age: 25 },
    })

    const result = await createMember({ firstName: 'New', lastName: 'User', email: 'new@test.com', age: 25 })

    expect(mockApi.post).toHaveBeenCalledWith('/users/add', { firstName: 'New', lastName: 'User', email: 'new@test.com', age: 25 })
    expect(result.name).toBe('New User')
  })
})
