<template>
  <nav v-if="cities.length" :aria-label="title">
    <h2 class="text-xl font-semibold text-gray-800 mb-3">{{ title }}</h2>
    <ul class="flex flex-wrap gap-2">
      <li v-for="city in cities" :key="city.slug">
        <NuxtLink
          :to="`/bar-di/${city.slug}`"
          class="inline-block px-3 py-1 text-sm rounded-full border border-gray-300 text-gray-800 transition-colors hover:bg-black hover:text-yellow-500 hover:border-yellow-500">
          Bar di {{ city.name }}
          <span class="text-gray-400">({{ city.count }})</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  cities: { name: string; slug: string; count: number }[]
  title?: string
}>()
</script>
