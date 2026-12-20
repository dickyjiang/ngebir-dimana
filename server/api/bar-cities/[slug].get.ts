import { serverSupabaseClient } from '#supabase/server'

// All published bars in one city, for /bar-di/:city and the "other bars" list on bar pages.
export default defineEventHandler(async (event) => {
  const slug = String(getRouterParam(event, 'slug') || '').toLowerCase()
  const client = await serverSupabaseClient(event)

  const cities = await listBarCities(client)
  const city = cities.find((c) => c.slug === slug)
  if (!city) throw createError({ statusCode: 404, statusMessage: 'City not found' })

  const { data, error } = await client
    .from('cafes')
    .select('id, name, city, photo, slug_name, description, rating, range')
    .eq('is_published', true)
    .not('slug_name', 'is', null)
    .ilike('city', city.name.replace(/[\\%_]/g, (m) => `\\${m}`))
    .order('rating', { ascending: false, nullsFirst: false })
    .order('name', { ascending: true })
    .limit(1000)

  if (error) throw createError({ statusMessage: error.message })

  return {
    city,
    bars: data || [],
    otherCities: cities.filter((c) => c.slug !== slug),
  }
})
