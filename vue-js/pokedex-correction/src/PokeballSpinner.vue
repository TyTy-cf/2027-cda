<script lang="ts">
import {defineComponent, type PropType} from 'vue'

export type BallType = 'poke' | 'super' | 'hyper' | 'master';

export default defineComponent({
  name: "PokeballSpinner",
  props: {
    size: {
      type: String,
      default: '3rem',
    },
    fullscreen: {
      type: Boolean,
      default: false,
    },
    ball: {
      type: String as PropType<BallType>,
      default: 'poke',
      validator: (value: string): boolean => ['poke', 'super', 'hyper', 'master'].includes(value),
    },
  },
})
</script>

<template>
  <div :class="['ball-wrapper', { 'ball-wrapper--fullscreen': fullscreen }]">
    <div :class="['ball', `ball--${ball}`]" :style="{ '--size': size }" role="status">
      <span class="visually-hidden">Chargement...</span>
    </div>
  </div>
</template>

<style scoped>
/* centre la ball horizontalement et verticalement dans son parent */
.ball-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 1rem;
}

/* centre la ball au milieu de l'écran, quel que soit le scroll */
.ball-wrapper--fullscreen {
  position: fixed;
  inset: 0;
  padding: 0;
  z-index: 1000;
  pointer-events: none;
}

.ball {
  --border: calc(var(--size) / 16);
  --top: #e3350d;
  --dark: #222;
  position: relative;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  border: var(--border) solid var(--dark);
  overflow: hidden;
  /* moitié haute colorée, bande noire, moitié basse blanche */
  background: linear-gradient(
    to bottom,
    var(--top) 0 calc(50% - var(--border) / 2),
    var(--dark) calc(50% - var(--border) / 2) calc(50% + var(--border) / 2),
    #fff calc(50% + var(--border) / 2) 100%
  );
  animation: ball-spin 1s linear infinite;
}

/* motif de la moitié haute (vide pour la Pokéball) */
.ball::before {
  content: '';
  position: absolute;
  inset: 0 0 calc(50% + var(--border) / 2) 0;
}

/* bouton central */
.ball::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 30%;
  height: 30%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #fff;
  border: var(--border) solid var(--dark);
  box-sizing: border-box;
  z-index: 1;
}

/* Superball : haut bleu avec deux bandes rouges */
.ball--super {
  --top: #3b6fd4;
}

.ball--super::before {
  background: linear-gradient(
    to right,
    transparent 0 14%,
    #e3350d 14% 30%,
    transparent 30% 70%,
    #e3350d 70% 86%,
    transparent 86% 100%
  );
}

/* Hyperball : haut noir avec les côtés jaunes (forme de « H ») */
.ball--hyper {
  --top: var(--dark);
}

.ball--hyper::before {
  background: linear-gradient(
    to right,
    #f5c518 0 28%,
    transparent 28% 72%,
    #f5c518 72% 100%
  );
}

/* Masterball : haut violet, deux pastilles roses et un « M » blanc */
.ball--master {
  --top: #7b3fa0;
}

.ball--master::before {
  --dot: calc(var(--size) * 0.11);
  content: 'M';
  display: flex;
  justify-content: center;
  padding-top: calc(var(--size) * 0.06);
  color: #fff;
  font-family: Arial, sans-serif;
  font-weight: 900;
  font-size: calc(var(--size) * 0.2);
  line-height: 1;
  background:
    radial-gradient(circle at 20% 68%, #ec6fa8 0 var(--dot), transparent var(--dot)),
    radial-gradient(circle at 80% 68%, #ec6fa8 0 var(--dot), transparent var(--dot));
}

@keyframes ball-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ball {
    animation-duration: 3s;
  }
}
</style>
