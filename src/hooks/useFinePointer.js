import { useState } from 'react';

export function useFinePointer() {
  const [fine] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  return fine;
}
