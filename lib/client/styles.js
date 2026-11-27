/**
 * Studio chrome. Colors come from the host alias tokens.
 * Narrow panels stack the work list above the current page. Page names stay in the flow.
 */
export const studioCss = `
.matrix-studio {
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: auto;
  padding: 0.75rem 1rem 1rem;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
[data-platform='darwin'] .matrix-studio-main {
  padding-top: var(--dsh-frame-top-clearance, 0px);
}
.matrix-studio button {
  margin: 0;
  padding: 0.25rem 0.6rem;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 999px;
  cursor: pointer;
}
.matrix-studio button:focus-visible {
  outline: 2px solid var(--dsw-alias-label-tertiary);
  outline-offset: 1px;
}
.matrix-studio button[aria-selected="true"],
.matrix-studio button[aria-current="true"] {
  border-color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-bar,
.matrix-studio-sub,
.matrix-studio-pages {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
}
.matrix-studio-brand {
  font-weight: 600;
  margin-right: 0.25rem;
}
.matrix-studio-muted {
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-split {
  display: flex;
  flex: 1 1 auto;
  gap: 0.75rem;
  min-width: 0;
  min-height: 0;
}
.matrix-studio[data-layout="split"] .matrix-studio-split {
  flex-direction: row;
  align-items: stretch;
}
.matrix-studio[data-layout="stack"] .matrix-studio-split {
  flex-direction: column;
}
.matrix-studio-list {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.35rem;
  min-width: 0;
}
.matrix-studio[data-layout="split"] .matrix-studio-list {
  flex: 0 0 16rem;
}
.matrix-studio-work {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-radius: 0.6rem;
  text-align: start;
}
.matrix-studio-work small {
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-desk {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.6rem;
  min-width: 0;
}
.matrix-studio-result {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  min-width: 0;
}
.matrix-studio-stages {
  margin: 0;
  padding-left: 1.2rem;
}
.matrix-studio input {
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-label-tertiary);
  border-radius: 0.4rem;
  padding: 0.3rem 0.5rem;
}
.matrix-studio [role="alert"] {
  color: var(--dsw-alias-label-primary);
}
`;
let installed = false;
export function ensureStyles() {
    if (installed || typeof document === 'undefined')
        return;
    const current = document.querySelector('style[data-matrix-studio]');
    if (current !== null) {
        if (current.textContent !== studioCss)
            current.textContent = studioCss;
        installed = true;
        return;
    }
    const style = document.createElement('style');
    style.dataset.matrixStudio = '';
    style.textContent = studioCss;
    document.head.appendChild(style);
    installed = true;
}
//# sourceMappingURL=styles.js.map