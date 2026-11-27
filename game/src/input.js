import { KEYS } from "./config.js";

export function bindInput(canvas, actions) {
  const held = new Set();
  const down = (event) => {
    if (["Space", "ArrowUp", "ArrowDown"].includes(event.code)) event.preventDefault();
    held.add(event.code);
    if (event.code === "KeyP") actions.pause();
    if (event.code === "KeyM") actions.mute();
    if (event.code === "KeyR") actions.restart();
    if (KEYS.jump.includes(event.code)) actions.jump();
    if (event.code === "Enter") actions.start();
  };
  const up = (event) => held.delete(event.code);
  const pointer = () => actions.pointer();
  window.addEventListener("keydown", down);
  window.addEventListener("keyup", up);
  canvas.addEventListener("pointerdown", pointer);
  return {
    slide: () => KEYS.slide.some((code) => held.has(code)),
    destroy() {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      canvas.removeEventListener("pointerdown", pointer);
    },
  };
}
