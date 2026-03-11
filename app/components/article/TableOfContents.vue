<script setup lang="ts">
const { t } = useI18n()

interface TocItem {
  id: string
  text: string
  level: number
}

const items = ref<TocItem[]>([])
const activeId = ref('')

onMounted(() => {
  // Extraire les H2 du contenu article
  const contenu = document.querySelector('.article-contenu')
  if (!contenu) return

  const headings = contenu.querySelectorAll('h2, h3')
  const tocItems: TocItem[] = []

  headings.forEach((heading, i) => {
    const el = heading as HTMLElement
    if (!el.id) el.id = `heading-${i}`
    tocItems.push({
      id: el.id,
      text: el.textContent?.trim() ?? '',
      level: el.tagName === 'H2' ? 2 : 3,
    })
  })

  items.value = tocItems

  // Observer pour highlight actif
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeId.value = entry.target.id
        }
      }
    },
    { rootMargin: '-80px 0px -70% 0px', threshold: 0.1 }
  )

  headings.forEach((h) => observer.observe(h))
  onUnmounted(() => observer.disconnect())
})

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <nav v-if="items.length > 0" class="toc" aria-label="Table des matières">
    <h4 class="toc__titre">{{ t('article.toc') }}</h4>
    <ul class="toc__liste">
      <li
        v-for="item in items"
        :key="item.id"
        class="toc__item"
        :class="{
          'toc__item--active': activeId === item.id,
          'toc__item--h3': item.level === 3,
        }"
      >
        <button class="toc__lien" @click="scrollTo(item.id)">
          {{ item.text }}
        </button>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.toc {
  background: #FAFAFA;
  border: 1px solid #EEEEEE;
  border-radius: 8px;
  padding: 1.25rem;
  position: sticky;
  top: 120px;
}

.toc__titre {
  font-size: 0.875rem;
  font-weight: 700;
  color: #0F1923;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin: 0 0 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #E5E5E5;
}

.toc__liste {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.toc__item {
  border-left: 2px solid transparent;
  transition: border-color 150ms ease;
}

.toc__item--active {
  border-left-color: #1E6EB5;
}

.toc__item--h3 {
  padding-left: 0.75rem;
}

.toc__lien {
  display: block;
  width: 100%;
  text-align: left;
  padding: 0.375rem 0.625rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #666666;
  background: none;
  border: none;
  cursor: pointer;
  line-height: 1.4;
  transition: color 150ms ease;
}

.toc__item--active .toc__lien {
  color: #1E6EB5;
  font-weight: 600;
}

.toc__lien:hover {
  color: #1E6EB5;
}
</style>
