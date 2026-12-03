import { useEffect } from 'react'

export default function useReveal(dep) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('vis'))
      return undefined
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('vis')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    const timer = window.setTimeout(() => elements.forEach(element => observer.observe(element)), 40)
    return () => { window.clearTimeout(timer); observer.disconnect() }
  }, [dep])
}
