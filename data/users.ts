import type { User } from '@/types'

/**
 * Mock users for fase 1.
 * Plain passwords are intentional for the demo. Replace with hashed credentials
 * and a real database before production use.
 */
type MockUser = User & { password: string }

export const MOCK_USERS: MockUser[] = [
  {
    id: 'u-admin',
    email: 'admin@vicente.test',
    password: 'admin123',
    name: 'Studio Admin',
    role: 'admin',
  },
  {
    id: 'u-user',
    email: 'user@vicente.test',
    password: 'user123',
    name: 'Tamu Vicente',
    role: 'user',
  },
]

export function findUserByCredentials(email: string, password: string): User | null {
  const match = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  )
  if (!match) return null
  const { password: _ignored, ...safe } = match
  void _ignored
  return safe
}
