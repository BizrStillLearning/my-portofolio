<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { Globe, ExternalLink, ChevronRight } from 'lucide-vue-next';
import { completedProjects } from '../../data/completedProjects.js';

const { t } = useI18n();
const router = useRouter();
const imageStage = ref({});
const loadedImages = ref({});

const projects = computed(() => {
  return completedProjects.map((proj) => ({
    ...proj,
    title: t(`portfolio.completed_projects.items.${proj.i18nKey}.title`),
    category: t(`portfolio.completed_projects.items.${proj.i18nKey}.category`),
    description: t(`portfolio.completed_projects.items.${proj.i18nKey}.short_desc`)
  }));
});

const getImageSrc = (project) => {
  const stage = imageStage.value[project.id] || 'primary';
  return stage === 'fallback' ? project.fallbackScreenshotUrl : project.screenshotUrl;
};

const handleImageError = (project) => {
  const stage = imageStage.value[project.id] || 'primary';
  if (stage === 'primary' && project.fallbackScreenshotUrl) {
    imageStage.value[project.id] = 'fallback';
  } else {
    imageStage.value[project.id] = 'error';
  }
};

const handleImageLoad = (id) => {
  loadedImages.value[id] = true;
};

const goToDetail = (slug) => {
  router.push({ name: 'ProjectDetail', params: { slug } });
};
</script>

<template>
  <div class="grid md:grid-cols-2 gap-6">
    <div
        v-for="(project, index) in projects"
        :key="project.id"
        @click="goToDetail(project.slug)"
        role="button"
        tabindex="0"
        @keydown.enter="goToDetail(project.slug)"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 500, delay: index * 80, ease: [0.22, 1, 0.36, 1] } }"
        class="group flex flex-col rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(2,6,23,0.25)] dark:hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] hover:border-slate-300 dark:hover:border-white/20 cursor-pointer"
    >
      <!-- Browser Preview Frame -->
      <div class="relative h-56 shrink-0 overflow-hidden border-b border-slate-100 dark:border-white/5 bg-slate-100 dark:bg-slate-900">
        <!-- Browser Top Bar -->
        <div class="relative z-10 flex items-center justify-between px-3.5 py-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/70 dark:border-white/10">
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          </div>
          <div class="flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-[11px] font-mono text-slate-500 dark:text-slate-400 max-w-[60%] truncate">
            <Globe class="w-3 h-3 shrink-0 text-blue-500" />
            <span class="truncate">{{ project.domain }}</span>
          </div>
          <span class="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
            <span class="relative flex h-1.5 w-1.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            Live
          </span>
        </div>

        <!-- Homepage Live Preview Image -->
        <div class="relative h-[calc(100%-33px)] w-full overflow-hidden">
          <div
              v-if="!loadedImages[project.id] && imageStage[project.id] !== 'error'"
              class="absolute inset-0 animate-pulse bg-gradient-to-br opacity-20"
              :class="project.accent"
          ></div>

          <img
              v-if="imageStage[project.id] !== 'error'"
              :src="getImageSrc(project)"
              :alt="project.title"
              loading="lazy"
              @load="handleImageLoad(project.id)"
              @error="handleImageError(project)"
              class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />

          <div
              v-else
              class="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br text-white"
              :class="project.accent"
          >
            <Globe class="w-10 h-10 mb-2 opacity-90" />
            <span class="text-sm font-bold tracking-tight">{{ project.domain }}</span>
          </div>

          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        </div>
      </div>

      <!-- Card Body -->
      <div class="p-6 flex flex-1 flex-col">
        <div class="flex items-center justify-between gap-2 mb-3">
          <span
              class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
              :class="project.badgeColor"
          >
            {{ project.category }}
          </span>
          <span class="text-xs font-mono text-slate-400 dark:text-slate-500 tabular-nums">
            {{ project.year }}
          </span>
        </div>

        <h3 class="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {{ project.title }}
        </h3>

        <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-5 line-clamp-2">
          {{ project.description }}
        </p>

        <div class="flex flex-wrap gap-1.5 mb-6">
          <span
              v-for="tag in project.tags"
              :key="tag"
              class="rounded-md border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400"
          >
            {{ tag }}
          </span>
        </div>

        <!-- Action Buttons -->
        <div class="mt-auto pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-3">
          <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {{ t('portfolio.completed_projects.view_detail') }}
            <ChevronRight class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
          </span>

          <a
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              @click.stop
              class="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group/btn"
          >
            <span>{{ t('portfolio.completed_projects.live_preview') }}</span>
            <ExternalLink class="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
