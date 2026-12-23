export const scroller = {
  lenis: null,
  to(target, options = {}) {
    if (typeof target === 'number') {
      if (this.lenis) this.lenis.scrollTo(target, { duration: 1.6, ...options });
      else window.scrollTo({ top: target, behavior: options.immediate ? 'auto' : 'smooth' });
      return;
    }
    const node = typeof target === 'string' ? document.querySelector(target) : target;
    if (!node) return;
    if (this.lenis) this.lenis.scrollTo(node, { duration: 1.6, offset: -80, ...options });
    else node.scrollIntoView({ behavior: 'smooth' });
  },
  top() {
    if (this.lenis) this.lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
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
