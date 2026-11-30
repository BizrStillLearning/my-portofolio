<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useThemeStore } from '../stores/themeStore';
import { applyDirection } from '../il8n.js';
import { completedProjects } from '../data/completedProjects.js';
import {
  ArrowLeft,
  ExternalLink,
  Globe,
  CheckCircle2,
  Calendar,
  User,
  Sun,
  Moon,
  ChevronDown,
  ArrowRight
} from 'lucide-vue-next';

const route = useRoute();
const router = useRouter();
const { t, tm, rt, locale } = useI18n();
const themeStore = useThemeStore();

const imageStage = ref('primary');
const isImageLoaded = ref(false);
const isLangOpen = ref(false);

const languages = [
  { code: 'en', label: 'English', flagCode: 'us' },
  { code: 'id', label: 'Indonesia', flagCode: 'id' },
  { code: 'jp', label: '日本語', flagCode: 'jp' },
  { code: 'kr', label: '한국어', flagCode: 'kr' },
  { code: 'zh', label: '中文', flagCode: 'cn' },
  { code: 'es', label: 'Español', flagCode: 'es' },
  { code: 'ar', label: 'العربية', flagCode: 'sa' }
];

const currentFlagUrl = computed(() => {
  const current = languages.find(lang => lang.code === locale.value);
  const code = current ? current.flagCode : 'us';
  return `https://flagcdn.com/w40/${code}.png`;
});

const changeLang = (newLang) => {
  locale.value = newLang;
  localStorage.setItem('user_lang', newLang);
  applyDirection(newLang);
  isLangOpen.value = false;
};

const rawProject = computed(() =>
  completedProjects.find(p => p.slug === route.params.slug) || null
);

const project = computed(() => {
  if (!rawProject.value) return null;
  const p = rawProject.value;
  const rawHighlights = tm(`portfolio.completed_projects.items.${p.i18nKey}.highlights`);
  return {
    ...p,
    title: t(`portfolio.completed_projects.items.${p.i18nKey}.title`),
    category: t(`portfolio.completed_projects.items.${p.i18nKey}.category`),
    role: t(`portfolio.completed_projects.items.${p.i18nKey}.role`),
    shortDesc: t(`portfolio.completed_projects.items.${p.i18nKey}.short_desc`),
    fullDesc: t(`portfolio.completed_projects.items.${p.i18nKey}.full_desc`),
    highlights: Array.isArray(rawHighlights) ? rawHighlights.map(item => rt(item)) : []
  };
});

const previewSrc = computed(() => {
  if (!project.value) return '';
  return imageStage.value === 'fallback'
    ? project.value.fallbackScreenshotUrl
    : project.value.screenshotUrl;
});

const handleImageError = () => {
  if (imageStage.value === 'primary' && project.value?.fallbackScreenshotUrl) {
    imageStage.value = 'fallback';
  } else {
    imageStage.value = 'error';
  }
};

const otherProject = computed(() => {
  if (!rawProject.value) return null;
  const other = completedProjects.find(p => p.slug !== rawProject.value.slug);
  if (!other) return null;
  return {
    ...other,
    title: t(`portfolio.completed_projects.items.${other.i18nKey}.title`),
    category: t(`portfolio.completed_projects.items.${other.i18nKey}.category`)
  };
});

watch(() => route.params.slug, () => {
  imageStage.value = 'primary';
  isImageLoaded.value = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const goBackToPortfolio = async () => {
  await router.push('/');
  setTimeout(() => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  }, 700);
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-white transition-colors duration-300">
    <!-- Top Header -->
    <header class="sticky top-0 z-50 border-b border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
      <div class="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between gap-4">
        <button
            @click="goBackToPortfolio"
            class="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
        >
          <ArrowLeft class="w-4 h-4 rtl:rotate-180" />
          <span>{{ t('portfolio.completed_projects.back_to_portfolio') }}</span>
        </button>

        <div class="flex items-center gap-2.5">
          <!-- Language Switcher -->
          <div class="relative">
            <button
                @click="isLangOpen = !isLangOpen"
                class="flex items-center gap-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white text-xs font-bold rounded-full px-3 py-2 cursor-pointer"
            >
              <img :src="currentFlagUrl" class="w-4 h-3 object-cover rounded-sm" alt="flag" />
              <span class="uppercase">{{ locale }}</span>
              <ChevronDown class="w-3.5 h-3.5 text-slate-400" :class="{ 'rotate-180': isLangOpen }" />
            </button>

            <div
                v-if="isLangOpen"
                class="absolute top-full end-0 mt-2 w-40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
            >
              <button
                  v-for="lang in languages"
                  :key="lang.code"
                  @click="changeLang(lang.code)"
                  class="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold hover:bg-blue-50 dark:hover:bg-white/5 cursor-pointer"
                  :class="locale === lang.code ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-white/10' : 'text-slate-600 dark:text-slate-400'"
              >
                <img :src="`https://flagcdn.com/w40/${lang.flagCode}.png`" class="w-4 h-3 object-cover rounded-sm" alt="flag" />
                <span>{{ lang.label }}</span>
              </button>
            </div>
          </div>

          <!-- Theme Toggle -->
          <button
              @click="themeStore.toggleTheme()"
              class="p-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-blue-400 cursor-pointer"
          >
            <Sun v-if="themeStore.isDark" class="w-4 h-4" />
            <Moon v-else class="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>

    <!-- Not Found -->
    <div v-if="!project" class="mx-auto max-w-3xl px-6 py-28 text-center">
      <Globe class="w-12 h-12 mx-auto mb-4 text-slate-300 dark:text-slate-700" />
      <h1 class="text-2xl font-bold mb-4">{{ t('portfolio.completed_projects.not_found') }}</h1>
      <button
          @click="goBackToPortfolio"
          class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
      >
        <ArrowLeft class="w-4 h-4 rtl:rotate-180" />
        {{ t('portfolio.completed_projects.back_to_portfolio') }}
      </button>
    </div>

    <!-- Detail Content -->
    <main v-else class="mx-auto max-w-6xl px-6 py-12 md:py-16 space-y-12">
      <!-- Project Hero Header -->
      <div class="space-y-6">
        <div class="flex flex-wrap items-center gap-3">
          <span
              class="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
              :class="project.badgeColor"
          >
            {{ project.category }}
          </span>
          <span class="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            {{ t('portfolio.completed_projects.live_badge') }}
          </span>
        </div>

        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div class="max-w-3xl">
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.12] mb-4">
              {{ project.title }}
            </h1>
            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ project.shortDesc }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <a
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>{{ t('portfolio.completed_projects.live_preview') }}</span>
              <ExternalLink class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <!-- Browser Preview Window (Full-Color Homepage Live Preview Image) -->
      <div class="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 overflow-hidden shadow-[0_25px_60px_-20px_rgba(2,6,23,0.2)] dark:shadow-[0_25px_60px_-20px_rgba(0,0,0,0.6)]">
        <!-- Browser Chrome -->
        <div class="flex items-center justify-between px-5 py-3.5 bg-slate-100/80 dark:bg-slate-950/60 border-b border-slate-200 dark:border-white/10">
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-full bg-rose-400"></span>
            <span class="w-3 h-3 rounded-full bg-amber-400"></span>
            <span class="w-3 h-3 rounded-full bg-emerald-400"></span>
          </div>

          <a
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors max-w-[65%] truncate"
          >
            <Globe class="w-3.5 h-3.5 shrink-0 text-blue-500" />
            <span class="truncate">{{ project.liveUrl }}</span>
          </a>

          <a
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              :title="t('portfolio.completed_projects.live_preview')"
          >
            <ExternalLink class="w-4 h-4" />
          </a>
        </div>

        <!-- Preview Body -->
        <div class="relative w-full aspect-[16/9] min-h-[300px] max-h-[620px] bg-slate-100 dark:bg-slate-900 overflow-hidden">
          <div
              v-if="!isImageLoaded && imageStage !== 'error'"
              class="absolute inset-0 animate-pulse bg-gradient-to-br opacity-20"
              :class="project.accent"
          ></div>

          <img
              v-if="imageStage !== 'error'"
              :src="previewSrc"
              :alt="project.title"
              @load="isImageLoaded = true"
              @error="handleImageError"
              class="w-full h-full object-cover object-top"
          />

          <div
              v-else
              class="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br text-white"
              :class="project.accent"
          >
            <Globe class="w-14 h-14 mb-4 opacity-90" />
            <h3 class="text-xl font-bold mb-2">{{ project.title }}</h3>
            <p class="text-sm opacity-85 mb-6">{{ project.liveUrl }}</p>
            <a
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-5 py-2.5 text-xs font-bold shadow-lg"
            >
              {{ t('portfolio.completed_projects.live_preview') }}
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      <!-- Description & Metadata Grid -->
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Left: Overview & Highlights -->
        <div class="lg:col-span-2 space-y-8">
          <div class="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7">
            <h2 class="text-xl font-bold mb-4">{{ t('portfolio.completed_projects.overview_title') }}</h2>
            <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
              {{ project.fullDesc }}
            </p>
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7">
            <h2 class="text-xl font-bold mb-5">{{ t('portfolio.completed_projects.highlights_title') }}</h2>
            <ul class="space-y-3.5">
              <li
                  v-for="(item, idx) in project.highlights"
                  :key="idx"
                  class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300"
              >
                <CheckCircle2 class="w-5 h-5 shrink-0 text-emerald-500 mt-0.5" />
                <span class="leading-relaxed">{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right: Project Info Sidebar -->
        <div class="space-y-6">
          <div class="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7 space-y-5">
            <h2 class="text-lg font-bold">{{ t('portfolio.completed_projects.info_title') }}</h2>

            <div class="space-y-4 text-sm">
              <div class="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/5">
                <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <User class="w-4 h-4" />
                  {{ t('portfolio.completed_projects.role_label') }}
                </span>
                <span class="font-semibold text-end">{{ project.role }}</span>
              </div>

              <div class="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/5">
                <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Calendar class="w-4 h-4" />
                  {{ t('portfolio.completed_projects.year_label') }}
                </span>
                <span class="font-semibold tabular-nums">{{ project.year }}</span>
              </div>

              <div class="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/5">
                <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Globe class="w-4 h-4" />
                  {{ t('portfolio.completed_projects.domain_label') }}
                </span>
                <a
                    :href="project.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {{ project.domain }}
                </a>
              </div>
            </div>

            <div class="flex flex-wrap gap-2 pt-1">
              <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {{ tag }}
              </span>
            </div>

            <a
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-5 py-3 text-sm font-semibold text-white dark:text-slate-900 transition-all hover:-translate-y-0.5"
            >
              <span>{{ t('portfolio.completed_projects.live_preview') }}</span>
              <ExternalLink class="w-4 h-4" />
            </a>
          </div>

          <!-- Other Project Card -->
          <div
              v-if="otherProject"
              @click="router.push({ name: 'ProjectDetail', params: { slug: otherProject.slug } })"
              role="button"
              tabindex="0"
              @keydown.enter="router.push({ name: 'ProjectDetail', params: { slug: otherProject.slug } })"
              class="group rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 cursor-pointer hover:border-blue-500/40 transition-all"
          >
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {{ t('portfolio.completed_projects.other_project') }}
            </span>
            <div class="mt-2 flex items-center justify-between gap-3">
              <div>
                <h3 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {{ otherProject.title }}
                </h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">{{ otherProject.domain }}</p>
              </div>
              <ArrowRight class="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all" />
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
