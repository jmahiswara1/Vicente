'use server'

import { markMessageRead } from '@/lib/db/messages.repo'

export async function markMessageReadAction(id: string): Promise<void> {
  await markMessageRead(id)
}
