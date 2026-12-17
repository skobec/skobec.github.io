<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <span class="brand__mark brand__mark--sm" aria-hidden="true">RS</span>
        <div>
          <strong>{{ content.footer.rights }}</strong>
          <span>{{ content.footer.note }}</span>
        </div>
      </div>

      <p class="footer__built">{{ content.footer.built }}</p>

      <a href="#top" class="footer__top">
        {{ content.actions.backTop }}
        <UiIcon name="arrowUp" :size="16" />
      </a>
    </div>
  </footer>
</template>
