import { serverSupabaseClient } from '#supabase/server'

// Cities that have published bars, for the crawlable /bar-di pages.
export default defineEventHandler(async (event) => {
  const client = await serverSupabaseClient(event)
  return { cities: await listBarCities(client) }
})
