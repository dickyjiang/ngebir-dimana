<template>
  <div class="container mx-auto p-4">
    <nav class="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
      <NuxtLink to="/" class="hover:underline">Beranda</NuxtLink>
      <span class="mx-1">/</span>
      <NuxtLink to="/bar-di" class="hover:underline">Bar per kota</NuxtLink>
      <span class="mx-1">/</span>
      <span class="text-gray-800">{{ city.name }}</span>
    </nav>

    <h1 class="text-2xl sm:text-4xl font-bold mb-2">Bar di {{ city.name }}</h1>
    <p class="text-gray-500 mb-6 max-w-3xl">
      {{ bars.length }} tempat ngebir di {{ city.name }} yang terdaftar di Ngebir Dimana, diurutkan dari rating
      tertinggi. Buka tiap bar untuk melihat alamat, jam buka, dan foto.
    </p>

    <ul class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
      <li
        v-for="bar in bars"
        :key="bar.id"
        class="rounded-md border overflow-hidden hover:shadow-md hover:border-gray-300 transition">
        <NuxtLink :to="`/bars/${bar.slug_name}`" class="flex flex-col h-full pb-4">
          <NuxtImg
            :src="bar.photo"
            :alt="`${bar.name} - bar di ${bar.city}`"
            class="w-full h-48 object-cover mb-3"
            loading="lazy"
            placeholder="/img/noimg.webp" />
          <div class="px-4 flex-1">
            <h2 class="text-lg font-semibold text-gray-800 leading-tight line-clamp-2">{{ bar.name }}</h2>
            <p v-if="bar.description" class="text-sm text-gray-500 line-clamp-2 mt-1">{{ plainText(bar.description) }}</p>
          </div>
          <div class="flex justify-between px-4 mt-3 text-xs text-gray-500">
            <span v-if="bar.rating">★ {{ bar.rating }}</span>
            <span class="font-semibold">{{ bar.range }}</span>
          </div>
        </NuxtLink>
      </li>
    </ul>

    <CityLinks :cities="otherCities" title="Bar di kota lain" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = String(route.params.city || '').toLowerCase()

const { data } = await useAsyncData(`bar-city-${slug}`, () =>
  $fetch(`/api/bar-cities/${slug}`, { headers: useRequestHeaders(['cookie']) }).catch(() => null),
)

if (!data.value) {
  throw createError({ statusCode: 404, statusMessage: 'City not found', fatal: true })
}

const city = computed(() => data.value!.city)
const bars = computed(() => data.value!.bars)
const otherCities = computed(() => data.value!.otherCities)

function plainText(html: string) {
  return String(html).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

const canonicalUrl = `https://ngebir.di-mana.com/bar-di/${slug}`
const cityName = data.value.city.name
const title = `${data.value.bars.length} Bar di ${cityName} | Ngebir Dimana?`
const description = `Daftar ${data.value.bars.length} bar dan tempat ngebir di ${cityName}: rooftop, sports bar, cocktail bar, dan brewery, lengkap dengan alamat dan jam buka.`

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: canonicalUrl,
  ogType: 'website',
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Bar di ${cityName}`,
        itemListElement: data.value.bars.map((bar, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `https://ngebir.di-mana.com/bars/${bar.slug_name}`,
          name: bar.name,
        })),
      }),
    },
  ],
})
</script>
