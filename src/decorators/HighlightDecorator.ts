export function applyHighlight(
  element: HTMLElement,
  isRecent: boolean,
): HTMLElement {
  if (isRecent) {
    element.classList.add("highlight");
  }
  return element;
}
