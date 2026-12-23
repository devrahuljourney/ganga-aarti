const listeners = new Set();

export const pageTransition = {
  go(to) {
    listeners.forEach(listener => listener(to));
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
};
