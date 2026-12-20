<template>
  <div class="container mx-auto p-4">
    <nav class="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
      <NuxtLink to="/" class="hover:underline">Beranda</NuxtLink>
      <span class="mx-1">/</span>
      <span class="text-gray-800">Bar per kota</span>
    </nav>

    <h1 class="text-2xl sm:text-4xl font-bold mb-2">Cari Bar per Kota di Indonesia</h1>
    <p class="text-gray-500 mb-8 max-w-3xl">
      Pilih kota untuk melihat semua bar, rooftop, sports bar, dan brewery yang ada di Ngebir Dimana.
      Saat ini ada {{ totalBars }} bar di {{ cities.length }} kota.
    </p>

    <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <li v-for="city in cities" :key="city.slug">
        <NuxtLink
          :to="`/bar-di/${city.slug}`"
          class="block rounded-md border p-4 hover:shadow-md hover:border-gray-300 transition">
          <h2 class="text-lg font-semibold text-gray-800">Bar di {{ city.name }}</h2>
          <p class="text-sm text-gray-500">{{ city.count }} tempat ngebir</p>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const { data } = await useAsyncData('bar-cities', () =>
  $fetch('/api/bar-cities', { headers: useRequestHeaders(['cookie']) }),
)

const cities = computed(() => data.value?.cities || [])
const totalBars = computed(() => cities.value.reduce((sum, c) => sum + c.count, 0))

const canonicalUrl = 'https://ngebir.di-mana.com/bar-di'
const description = 'Daftar bar di Indonesia per kota: Jakarta, Bali, Bandung, Medan, Surabaya, Tangerang, Yogyakarta, dan lainnya.'

useSeoMeta({
  title: 'Bar per Kota di Indonesia | Ngebir Dimana?',
  description,
  ogTitle: 'Bar per Kota di Indonesia | Ngebir Dimana?',
  ogDescription: description,
  ogUrl: canonicalUrl,
  ogType: 'website',
})
useHead({ link: [{ rel: 'canonical', href: canonicalUrl }] })
</script>
