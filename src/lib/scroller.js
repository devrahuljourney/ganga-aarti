export const scroller = {
  lenis: null,
  to(target, options = {}) {
    const node = typeof target === 'string' ? document.querySelector(target) : target;
    if (!node) return;
    if (this.lenis) this.lenis.scrollTo(node, { duration: 1.8, ...options });
    else node.scrollIntoView({ behavior: 'smooth' });
  },
  stop() {
    this.lenis?.stop();
    document.documentElement.classList.add('is-locked');
  },
  start() {
    this.lenis?.start();
    document.documentElement.classList.remove('is-locked');
  }
};
