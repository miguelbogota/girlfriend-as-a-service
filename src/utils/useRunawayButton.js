import { useCallback, useRef, useState } from "react";

export function useRunawayButton({
  repelRadius = 150,
  viewportPadding = 16,
} = {}) {
  const buttonRef = useRef(null);
  const offsetRef = useRef({ rotate: 0, x: 0, y: 0 });
  const [offset, setOffset] = useState({ rotate: 0, x: 0, y: 0 });

  const handleMouseMovement = useCallback(
    (event) => {
      if (!buttonRef.current || window.matchMedia("(pointer: coarse)").matches) {
        return;
      }

      const rect = buttonRef.current.getBoundingClientRect();
      const buttonCenterX = rect.left + rect.width / 2;
      const buttonCenterY = rect.top + rect.height / 2;
      const deltaX = event.clientX - buttonCenterX;
      const deltaY = event.clientY - buttonCenterY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance > repelRadius) {
        return;
      }

      const directionX = deltaX >= 0 ? -1 : 1;
      const directionY = deltaY >= 0 ? -1 : 1;
      const intensity = Math.max(0.35, (repelRadius - distance) / repelRadius);
      const stepX = directionX * (90 + Math.random() * 100) * intensity;
      const stepY = directionY * (48 + Math.random() * 74) * intensity;
      const minStepX = viewportPadding - rect.left;
      const maxStepX = window.innerWidth - rect.right - viewportPadding;
      const minStepY = viewportPadding - rect.top;
      const maxStepY = window.innerHeight - rect.bottom - viewportPadding;
      const nextOffset = {
        rotate: directionX * (5 + Math.random() * 7) * intensity,
        x: offsetRef.current.x + Math.min(Math.max(minStepX, stepX), maxStepX),
        y: offsetRef.current.y + Math.min(Math.max(minStepY, stepY), maxStepY),
      };

      offsetRef.current = nextOffset;
      setOffset(nextOffset);
    },
    [repelRadius, viewportPadding],
  );

  const resetRunawayButton = useCallback(() => {
    const nextOffset = { rotate: 0, x: 0, y: 0 };
    offsetRef.current = nextOffset;
    setOffset(nextOffset);
  }, []);

  return {
    buttonRef,
    buttonStyle: {
      transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.rotate}deg)`,
    },
    handleMouseMovement,
    placeholderStyle: undefined,
    resetRunawayButton,
  };
}
