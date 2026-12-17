<script setup lang="ts">
import type { CaseVisual } from '~/data/types'

defineProps<{ variant: CaseVisual }>()
</script>

<template>
  <div class="cv" :class="`cv--${variant}`" aria-hidden="true">
    <!-- Banking migration -->
    <template v-if="variant === 'bank'">
      <div class="cv-browser">
        <div class="cv-browser__bar">
          <span class="cv-browser__dots"><i /><i /><i /></span>
          <em>bereke.bank</em>
        </div>
        <div class="cv-bank">
          <div class="cv-bank__nav">
            <span class="is-active" />
            <span />
            <span />
            <span />
          </div>
          <div class="cv-bank__main">
            <div class="cv-bank__card">
              <span class="cv-bank__label">Available balance</span>
              <strong>2 480 000 ₸</strong>
              <span class="cv-bank__chip" />
              <span class="cv-bank__brand">VUE 3</span>
            </div>
            <div class="cv-bank__chart">
              <span v-for="(h, i) in [36, 58, 44, 78, 52, 90, 68]" :key="i" :style="`height:${h}%`" />
            </div>
          </div>
          <div class="cv-bank__calc">
            <span class="cv-bank__calc-title">Loan calculator</span>
            <span class="cv-bank__slider"><i style="width: 68%" /></span>
            <span class="cv-bank__slider"><i style="width: 44%" /></span>
            <span class="cv-bank__calc-btn">Apply</span>
          </div>
        </div>
      </div>
      <span class="cv-fchip cv-fchip--tl">
        <span class="cv-fchip__dot" />
        Vite · −60% build
      </span>
      <span class="cv-fchip cv-fchip--br">Vue 3 + TS</span>
    </template>

    <!-- Offline B2B -->
    <template v-else-if="variant === 'field'">
      <div class="cv-phone cv-phone--field">
        <span class="cv-phone__notch" />
        <div class="cv-phone__screen">
          <div class="cv-field__top">
            <span class="cv-offline">● Offline ready</span>
            <span class="cv-field__avatar" />
          </div>
          <div class="cv-field__photo">
            <svg viewBox="0 0 160 80" preserveAspectRatio="none">
              <path d="M0 66 34 34l24 22 22-30 46 40v14H0Z" fill="currentColor" opacity=".35" />
              <circle cx="124" cy="20" r="9" fill="currentColor" opacity=".55" />
            </svg>
            <span class="cv-field__photo-tag">Photo · 04</span>
          </div>
          <div class="cv-field__list">
            <div v-for="n in 3" :key="n" class="cv-field__row">
              <span class="cv-field__check"><UiIcon name="check" :size="11" /></span>
              <span class="cv-field__bar" :style="`width:${92 - n * 13}%`" />
              <span class="cv-field__time">14:0{{ n }}</span>
            </div>
          </div>
          <div class="cv-field__cta">Save defect</div>
        </div>
      </div>
      <span class="cv-fchip cv-fchip--tr">
        <UiIcon name="bolt" :size="14" />
        Sync queue · 3
      </span>
      <span class="cv-fchip cv-fchip--bl">App Store · Google Play</span>
    </template>

    <!-- Smart city map -->
    <template v-else-if="variant === 'city'">
      <div class="cv-phone cv-phone--city">
        <span class="cv-phone__notch" />
        <div class="cv-phone__screen cv-city">
          <div class="cv-city__map">
            <span class="cv-road cv-road--a" />
            <span class="cv-road cv-road--b" />
            <span class="cv-road cv-road--c" />
            <span class="cv-road cv-road--d" />
            <span class="cv-city__block cv-city__block--a" />
            <span class="cv-city__block cv-city__block--b" />
            <span class="cv-city__pin cv-city__pin--a"><UiIcon name="mapPin" :size="22" /></span>
            <span class="cv-city__pin cv-city__pin--b"><UiIcon name="mapPin" :size="18" /></span>
            <span class="cv-city__me" />
            <span class="cv-city__sheet">
              <strong>City services</strong>
              <span>16 places nearby · 2 min</span>
            </span>
          </div>
        </div>
      </div>
      <span class="cv-fchip cv-fchip--tl">
        <UiIcon name="mapPin" :size="14" />
        Geolocation on
      </span>
      <span class="cv-fchip cv-fchip--br">iOS · Android</span>
    </template>

    <!-- Realtime logistics -->
    <template v-else>
      <div class="cv-route">
        <div class="cv-route__head">
          <div>
            <span class="cv-route__eyebrow">Route 248 · Waste collection</span>
            <strong class="cv-route__title">Live trip status</strong>
          </div>
          <span class="cv-route__live"><i />LIVE</span>
        </div>
        <div class="cv-route__map">
          <svg viewBox="0 0 340 150" preserveAspectRatio="none">
            <path class="cv-route__grid" d="M0 40h340M0 90h340M60 0v150M160 0v150M260 0v150" />
            <path class="cv-route__path" d="M22 126C70 110 78 42 138 66s74 72 122 34 38-56 58-70" />
            <circle cx="22" cy="126" r="6" class="cv-route__dot cv-route__dot--start" />
            <circle cx="138" cy="66" r="4.5" class="cv-route__dot" />
            <circle cx="260" cy="100" r="4.5" class="cv-route__dot" />
            <circle cx="318" cy="30" r="6" class="cv-route__dot cv-route__dot--end" />
          </svg>
          <span class="cv-route__truck"><UiIcon name="arrowRight" :size="14" /></span>
        </div>
        <div class="cv-route__stats">
          <div>
            <span>ETA</span>
            <strong>14:32</strong>
          </div>
          <div>
            <span>Points</span>
            <strong>12 / 18</strong>
          </div>
          <div>
            <span>Transport</span>
            <strong>WebSocket</strong>
          </div>
        </div>
      </div>
      <span class="cv-fchip cv-fchip--tr">Flutter · iOS / Android</span>
    </template>
  </div>
</template>
