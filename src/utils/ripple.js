/**
 * Injects a short-lived expanding ripple span at the click position.
 * The target element must have `position: relative`, `overflow: hidden`,
 * and the `ripple-container` class (see index.css for the animation).
 *
 * Usage: <button className="ripple-container" onClick={triggerRipple}>
 */
export function triggerRipple(event) {
  const el = event.currentTarget;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 1.6;

  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;

  const span = document.createElement("span");
  span.className = "ripple-effect";
  span.style.width = `${size}px`;
  span.style.height = `${size}px`;
  span.style.left = `${x}px`;
  span.style.top = `${y}px`;

  el.appendChild(span);

  span.addEventListener("animationend", () => {
    span.remove();
  });
}
