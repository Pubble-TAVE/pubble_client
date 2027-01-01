import { useCallback, useEffectEvent, useLayoutEffect, useState } from 'react';

const layers: symbol[] = [];

export function useOverlayLayer(onEscape: () => void) {
  const [layer] = useState(() => Symbol('overlay'));
  const isTopLayer = useCallback(() => layers.at(-1) === layer, [layer]);
  const handleEscape = useEffectEvent(onEscape);

  useLayoutEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) return;
      if (!isTopLayer()) return;
      event.preventDefault();
      handleEscape();
    };

    layers.push(layer);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      layers.splice(layers.indexOf(layer), 1);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [layer, isTopLayer]);

  return isTopLayer;
}
