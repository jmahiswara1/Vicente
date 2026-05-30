'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { CartItem } from '@/types'
import { CART_STORAGE_KEY } from '@/lib/constants'

type CartState = {
  items: CartItem[]
  add: (item: CartItem) => void
  remove: (slug: string, size: string) => void
  setQty: (slug: string, size: string, qty: number) => void
  clear: () => void
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      add: (item) =>
        set((state) => {
          const existing = state.items.find((it) => it.slug === item.slug && it.size === item.size)
          if (existing) {
            return {
              items: state.items.map((it) =>
                it === existing ? { ...it, qty: it.qty + item.qty } : it,
              ),
            }
          }
          return { items: [...state.items, item] }
        }),

      remove: (slug, size) =>
        set((state) => ({
          items: state.items.filter((it) => !(it.slug === slug && it.size === size)),
        })),

      setQty: (slug, size, qty) =>
        set((state) => ({
          items: state.items
            .map((it) => (it.slug === slug && it.size === size ? { ...it, qty } : it))
            .filter((it) => it.qty > 0),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

export function selectSubtotal(items: CartItem[]): number {
  return items.reduce((sum, it) => sum + it.snapshot.price * it.qty, 0)
}

export function selectCount(items: CartItem[]): number {
  return items.reduce((sum, it) => sum + it.qty, 0)
}
