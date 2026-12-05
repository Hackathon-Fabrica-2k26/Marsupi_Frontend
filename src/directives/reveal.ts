import type { Directive } from 'vue'

/**
 * Revela o elemento quando ele entra na tela, uma única vez.
 * Uso: v-reveal ou v-reveal="120" (atraso em ms).
 * O estilo fica em main.css ([data-reveal] / .is-visible).
 */
let observer: IntersectionObserver | null = null

function getObserver (): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer?.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
    )
  }
  return observer
}

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted (el, binding) {
    el.dataset.reveal = ''
    if (binding.value) {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    }

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }
    getObserver().observe(el)
  },
  unmounted (el) {
    observer?.unobserve(el)
  },
}
