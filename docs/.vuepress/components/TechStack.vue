<script setup lang="ts">
import { computed, ref } from "vue";
import { RouteLink } from "vuepress/client";
import { techStack } from "../data/techStack";
import { techStackIcons } from "../data/techStackIcons";

const selected = ref("all");
const visibleGroups = computed(() =>
  techStack.filter((group) => selected.value === "all" || group.id === selected.value),
);
const total = techStack.reduce((count, group) => count + group.items.length, 0);
const categoryPaths: Record<string, string> = {
  security: "M12 3 4 6v6c0 4 5 8 8 9 3-1 8-5 8-9V6Z M9 12l2 2 4-4",
  languages: "m8 6-5 6 5 6 m8-12 5 6-5 6 m-3-14-2 16",
  frontend: "M3 5h18v14H3Z M3 9h18 M6 7h.01 M9 7h.01",
  backend: "M4 6a8 3 0 0 0 16 0 8 3 0 0 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0",
  deployment: "M4 4h16v12H4Z M8 21h8 M12 16v5",
  writing: "M6 3h9l3 3v15H6Z M15 3v3h3 M9 10h6 M9 14h6 M9 18h4",
};
</script>

<template>
  <div class="tech-stack">
    <nav class="stack-bar" aria-label="筛选技术分类">
      <button
        type="button"
        class="stack-chip"
        :aria-pressed="selected === 'all'"
        @click="selected = 'all'"
      >全部 <span>{{ total }}</span></button>
      <button
        v-for="group in techStack"
        :key="group.id"
        type="button"
        class="stack-chip"
        :aria-pressed="selected === group.id"
        @click="selected = group.id"
      >{{ group.title }} <span>{{ group.items.length }}</span></button>
    </nav>

    <div class="stack-groups">
      <template v-for="group in visibleGroups" :key="group.id">
        <p v-if="group.id === 'languages' && selected === 'all'" class="stack-divider">其他技术方向</p>
        <section
          :id="group.id"
          :aria-labelledby="`${group.id}-heading`"
          class="stack-group"
          :class="group.id"
        >
          <div v-if="group.id === 'security'" class="stack-hero">
            <h2 id="security-heading">{{ group.title }}</h2>
            <a href="#security-tools">浏览安全技术 <span aria-hidden="true">↓</span></a>
          </div>
          <h2 v-else :id="`${group.id}-heading`">
            <span class="stack-marker" aria-hidden="true"></span>
            {{ group.title }}
            <span class="stack-count">{{ group.items.length }}</span>
          </h2>
          <div
            :id="group.id === 'security' ? 'security-tools' : undefined"
            :tabindex="group.id === 'security' ? -1 : undefined"
            class="stack-grid"
          >
            <article v-for="item in group.items" :key="item.name" class="stack-card">
              <div class="stack-card-heading">
                <span class="stack-icon" :style="{ '--brand': techStackIcons[item.name]?.color || 'var(--group-color)' }">
                  <svg v-if="techStackIcons[item.name]" viewBox="0 0 24 24" aria-hidden="true" class="brand-icon">
                    <path :d="techStackIcons[item.name].path" />
                  </svg>
                  <svg v-else viewBox="0 0 24 24" aria-hidden="true" class="category-icon">
                    <path :d="categoryPaths[group.id]" />
                  </svg>
                </span>
                <h3>{{ item.name }}</h3>
              </div>
              <p>{{ item.usage }}</p>
              <div v-if="item.note" class="stack-notes">
                <RouteLink :to="item.note" :aria-label="`${item.name}：相关笔记`">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18H6Z M9 8h6 M9 12h6 M9 16h4" /></svg>
                  相关笔记 <span aria-hidden="true">↗</span>
                </RouteLink>
              </div>
            </article>
          </div>
        </section>
      </template>
    </div>
    <p class="stack-caption">品牌图标来自 <a href="https://simpleicons.org/">Simple Icons</a>，随站点本地加载；其余使用分类图标。</p>
  </div>
</template>

<style scoped>
:global(.vp-page:has(.tech-stack)) {
  --content-width: 1080px;
}

.tech-stack {
  --stack-accent: var(--vp-c-accent, #3eaf7c);
  --stack-border: var(--vp-c-divider, #eaecef);
  --stack-surface: var(--vp-c-bg-alt, #f8f8f8);
  --stack-text: var(--vp-c-text, #2c3e50);
  color: var(--stack-text);
  overflow-wrap: anywhere;
}

.stack-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px;
  border: 1px solid var(--stack-border);
  border-radius: 10px;
  background: var(--stack-surface);
}

.stack-chip {
  min-height: 36px;
  padding: 5px 12px;
  border: 1px solid var(--stack-border);
  border-radius: 999px;
  background: var(--vp-c-bg);
  color: inherit;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.stack-chip span { margin-left: 4px; font-variant-numeric: tabular-nums; }
.stack-chip[aria-pressed="true"] { background: var(--stack-accent); border-color: var(--stack-accent); color: var(--vp-c-bg); }
.stack-chip:hover { border-color: var(--stack-accent); }
.tech-stack :is(a, button):focus-visible { outline: 2px solid var(--stack-accent); outline-offset: 4px; }

.stack-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
  padding: 22px;
  border: 1px solid color-mix(in srgb, var(--stack-accent) 45%, var(--stack-border));
  border-radius: 12px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--stack-accent) 10%, transparent), transparent 70%);
}

.stack-hero h2 { margin: 0; padding: 0; border: 0; font-size: 24px; }
.stack-hero a { flex-shrink: 0; font-size: 14px; }
.stack-group { margin-top: 28px; }
#security-tools { scroll-margin-top: calc(var(--navbar-height, 60px) + 20px); }
.stack-group.security { --group-color: #c74740; }
.stack-group.languages { --group-color: #3979bc; }
.stack-group.frontend { --group-color: #8860b5; }
.stack-group.backend { --group-color: #197c72; }
.stack-group.deployment { --group-color: #8b6700; }
.stack-group.writing { --group-color: #a04072; }
.stack-group > h2 { display: flex; align-items: center; gap: 8px; margin: 0 0 14px; padding: 0; border: 0; font-size: 20px; }
.stack-marker { flex: 0 0 4px; height: 18px; border-radius: 2px; background: var(--group-color); }
.stack-count { padding: 1px 8px; border: 1px solid var(--stack-border); border-radius: 999px; font-size: 12px; font-weight: 400; font-variant-numeric: tabular-nums; background: var(--stack-surface); }
.stack-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 14px; }
.stack-card { display: flex; flex-direction: column; gap: 12px; padding: 16px; border: 1px solid var(--stack-border); border-radius: 10px; background: var(--vp-c-bg); transition: transform 150ms ease-out, border-color 150ms ease-out; }
.stack-group.security .stack-card { border-top: 3px solid var(--group-color); }
.stack-card:hover { transform: translateY(-2px); border-color: var(--group-color); }
.stack-card-heading { display: flex; align-items: center; gap: 10px; }
.stack-card h3 { margin: 0; padding: 0; font-size: 16px; line-height: 1.4; }
.stack-icon { display: grid; place-items: center; flex: 0 0 38px; height: 38px; border-radius: 9px; color: var(--brand); background: color-mix(in srgb, var(--brand) 12%, transparent); }
.stack-icon svg { width: 22px; height: 22px; }
.brand-icon { fill: currentColor; }
.category-icon, .stack-notes svg { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.stack-card p { margin: 0; font-size: 14px; line-height: 1.75; }
.stack-notes { margin-top: auto; padding-top: 4px; }
.stack-notes a { display: inline-flex; align-items: center; gap: 5px; min-height: 30px; padding: 1px 8px; border: 1px solid color-mix(in srgb, var(--stack-accent) 40%, var(--stack-border)); border-radius: 5px; font-size: 13px; }
.stack-notes svg { width: 14px; height: 14px; }
.stack-notes a:hover { background: color-mix(in srgb, var(--stack-accent) 10%, transparent); text-decoration: none; }
.stack-divider { display: flex; align-items: center; gap: 12px; margin: 36px 0 0; font-size: 14px; }
.stack-divider::after { flex: 1; content: ""; border-top: 1px dashed var(--stack-border); }
.stack-caption { margin-top: 28px; font-size: 12px; }
:global([data-theme="dark"] .stack-icon) { color: color-mix(in srgb, var(--brand) 60%, white); }

@media (max-width: 639px) {
  .stack-hero { align-items: flex-start; flex-direction: column; gap: 12px; padding: 18px; }
  .stack-bar { padding: 10px; }
  .stack-chip { min-height: 44px; }
  .stack-notes a { min-height: 36px; }
}

@media (prefers-reduced-motion: reduce) {
  .stack-card { transition: none; }
  .stack-card:hover { transform: none; }
}
</style>
