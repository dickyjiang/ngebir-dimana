import type { SupabaseClient } from '@supabase/supabase-js'
import { citySlug } from '../../utils/citySlug'

export interface BarCity {
  name: string
  slug: string
  count: number
}

/**
 * Lists every city that has at least one published bar, with its bar count.
 * Bars carry only a free-text `city` column (city_slug is empty), so the list
 * is built from that column rather than from the `city` table.
 */
export async function listBarCities(client: SupabaseClient): Promise<BarCity[]> {
  const pageSize = 1000
  const counts = new Map<string, BarCity>()
  let from = 0

  while (true) {
    const { data, error } = await client
      .from('cafes')
      .select('city')
      .eq('is_published', true)
      .not('city', 'is', null)
      .range(from, from + pageSize - 1)

    if (error) throw createError({ statusMessage: error.message })

    for (const row of data || []) {
      const name = String(row.city || '').trim()
      const slug = citySlug(name)
      if (!slug) continue
      const entry = counts.get(slug) || { name, slug, count: 0 }
      entry.count++
      counts.set(slug, entry)
    }

    if (!data || data.length < pageSize) break
    from += pageSize
  }

  return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}
