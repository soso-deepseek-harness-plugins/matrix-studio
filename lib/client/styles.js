/**
 * Studio chrome. Colors come from the host alias tokens so light and dark
 * schemes stay intact. Wide panels put the catalog on the left and the
 * workspace on the right; narrow panels turn the catalog into a strip above.
 */
export const studioCss = `
.matrix-studio {
  --ms-accent-soft: color-mix(in srgb, var(--dsw-alias-link) 14%, transparent);
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: auto;
  padding: 0.85rem 1rem 1rem;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-content-font-size, 13px);
  line-height: 1.5;
}
.matrix-studio *,
.matrix-studio *::before,
.matrix-studio *::after {
  box-sizing: border-box;
}
[data-platform='darwin'] .matrix-studio-main {
  padding-top: var(--dsh-frame-top-clearance, 0px);
}
.matrix-studio[data-layout="split"] {
  overflow: hidden;
}
.matrix-studio button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin: 0;
  padding: 0.35rem 0.7rem;
  font: inherit;
  line-height: 1.3;
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
}
.matrix-studio button:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.matrix-studio button:focus-visible,
.matrix-studio input:focus-visible,
.matrix-studio textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-link);
  outline-offset: 2px;
}
.matrix-studio-glyph {
  display: block;
  flex: none;
}
.matrix-studio-shell {
  display: flex;
  flex: 1 1 auto;
  gap: 0.75rem;
  min-width: 0;
  min-height: 0;
}
.matrix-studio[data-layout="split"] .matrix-studio-shell {
  flex-direction: row;
  align-items: stretch;
}
.matrix-studio[data-layout="stack"] .matrix-studio-shell {
  flex-direction: column;
}
.matrix-studio-catalog {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
  min-height: 0;
  padding: 0.85rem 0.6rem 0.9rem;
  border-radius: var(--dsw-radius-lg, 16px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5.5%, var(--dsw-alias-bg-base));
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio[data-layout="split"] .matrix-studio-catalog {
  flex: 0 0 12.5rem;
  width: 12.5rem;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.matrix-studio[data-layout="stack"] .matrix-studio-catalog {
  flex: none;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.6rem;
  padding: 0.6rem 0.7rem;
}
.matrix-studio-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.35rem 0.2rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.matrix-studio[data-layout="stack"] .matrix-studio-brand {
  padding: 0 0.35rem 0 0;
}
.matrix-studio-logo {
  display: grid;
  place-items: center;
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 0.6rem;
  color: var(--dsw-alias-label-on-color);
  background: var(--dsw-alias-button-info-fill);
  box-shadow: 0 1px 0 color-mix(in srgb, white 24%, transparent) inset;
}
.matrix-studio-tree,
.matrix-studio-tree ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.matrix-studio-tree {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}
.matrix-studio[data-layout="stack"] .matrix-studio-tree,
.matrix-studio[data-layout="stack"] .matrix-studio-tree > li {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.15rem;
}
.matrix-studio-tree ul {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin: 0.1rem 0 0.25rem;
  padding-left: 0;
}
.matrix-studio[data-layout="stack"] .matrix-studio-tree ul,
.matrix-studio[data-layout="stack"] .matrix-studio-tree ul ul {
  flex-direction: row;
  flex-wrap: wrap;
  margin: 0;
  padding-left: 0;
}
/* One row per tree node: the disclosure triangle, then the label button. */
.matrix-studio-row {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  min-width: 0;
}
/* Indentation comes from the level, so every domain sits at the same left edge. */
.matrix-studio-row[data-level="2"] {
  padding-left: 0.75rem;
}
.matrix-studio-row[data-level="3"] {
  padding-left: 1.5rem;
}
/* The narrow strip is a row of names, so the level no longer indents it. */
.matrix-studio[data-layout="stack"] .matrix-studio-row {
  padding-left: 0;
}
.matrix-studio .matrix-studio-caret,
.matrix-studio-caret-space {
  display: grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 1.35rem;
  height: 1.35rem;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  background: transparent;
  color: inherit;
}
.matrix-studio .matrix-studio-caret:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.matrix-studio-caret::before {
  content: "";
  width: 0;
  height: 0;
  border-left: 0.32rem solid var(--dsw-alias-label-tertiary);
  border-top: 0.24rem solid transparent;
  border-bottom: 0.24rem solid transparent;
  transition: transform 140ms ease;
}
.matrix-studio-caret[data-open="true"]::before {
  transform: rotate(90deg);
}
/* The label takes the rest of the row, so every level starts and ends the same.
   justify-content is repeated because the shared button rule centres by default. */
.matrix-studio .matrix-studio-row > .matrix-studio-node {
  flex: 1 1 auto;
  justify-content: flex-start;
  width: auto;
  min-width: 0;
}
.matrix-studio-node {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.4rem;
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  min-height: 1.85rem;
  padding: 0.3rem 0.5rem;
  border-radius: var(--dsw-radius-sm, 8px);
  color: var(--dsw-alias-label-secondary);
  text-align: start;
  white-space: nowrap;
}
.matrix-studio .matrix-studio-node {
  justify-content: flex-start;
}
.matrix-studio[data-layout="stack"] .matrix-studio-node {
  flex: none;
  width: auto;
}
.matrix-studio-node:hover {
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-node[data-level="1"] {
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-node[data-level="1"][data-enabled="false"] {
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-node[data-level="2"] {
  font-weight: 500;
}
.matrix-studio-leaf {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-node[data-domain-node="media"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-done-primary);
}
.matrix-studio-node[data-domain-node="stock"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-node[data-domain-node="office"] .matrix-studio-glyph {
  color: var(--dsw-alias-button-info-fill);
}
.matrix-studio-node[data-domain-node="commerce"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-warn-primary);
}
.matrix-studio-node[data-level="2"][data-channel="xhs"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-error-primary);
}
.matrix-studio-node[data-level="2"][data-channel="wx"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-node[data-page-tab="config"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-done-primary);
}
.matrix-studio-node[data-page-tab="create"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-node[aria-current="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-3);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.1),
    0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio-leaf[aria-current="true"] {
  color: var(--dsw-alias-label-primary);
  border-radius: 999px;
  box-shadow: 0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio-desk {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  padding: 0.65rem 0.9rem 1rem;
  border-radius: var(--dsw-radius-lg, 16px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.matrix-studio[data-layout="stack"] .matrix-studio-desk {
  min-height: 14rem;
}
.matrix-studio-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.65rem;
  padding-bottom: 0.7rem;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.matrix-studio-path {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  margin: 0;
  font-size: 1.02rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.matrix-studio-path > span:last-child > span:last-child {
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-slash {
  color: var(--dsw-alias-label-tertiary);
  font-weight: 400;
}
.matrix-studio-current {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.matrix-studio button.matrix-studio-back {
  min-height: 1.8rem;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio button.matrix-studio-head-new {
  margin-left: auto;
}

.matrix-studio-muted {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-hint,
.matrix-studio-note {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 1.5;
}
.matrix-studio-lead {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  line-height: 1.55;
}
.matrix-studio-kicker {
  margin: 0 0 0.15rem;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-soon {
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--dsw-alias-bg-layer-1);
}
.matrix-studio-count {
  min-width: 1.3rem;
  height: 1.3rem;
  padding: 0 0.35rem;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.matrix-studio-counts-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
  gap: 0.55rem;
}
.matrix-studio button.matrix-studio-card {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.4rem;
  min-height: 2.6rem;
  padding: 0.55rem 0.75rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-weight: 500;
}
.matrix-studio button.matrix-studio-card:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}
.matrix-studio button.matrix-studio-card[aria-pressed="true"] {
  color: var(--dsw-alias-label-primary);
  border-color: color-mix(in srgb, var(--ms-status, var(--dsw-alias-link)) 55%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--ms-status, var(--dsw-alias-link)) 12%, var(--dsw-alias-bg-base));
}
.matrix-studio-card[data-status-card="创作中"] { --ms-status: var(--dsw-alias-state-business-primary); }
.matrix-studio-card[data-status-card="待确认"] { --ms-status: var(--dsw-alias-state-warn-primary); }
.matrix-studio-card[data-status-card="已交付"] { --ms-status: var(--dsw-alias-state-success-primary); }
.matrix-studio-card[data-status-card="待复核"] { --ms-status: var(--dsw-alias-state-done-primary); }
.matrix-studio-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.matrix-studio-table th {
  padding: 0.35rem 0.5rem;
  text-align: start;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.matrix-studio-table td {
  padding: 0.4rem 0.5rem;
  text-align: start;
  vertical-align: middle;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.matrix-studio-table th:last-child,
.matrix-studio-table td:last-child {
  width: 1%;
  white-space: nowrap;
}
.matrix-studio-work-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.matrix-studio-work-row[data-current="true"] {
  background: var(--ms-accent-soft);
}
.matrix-studio button.matrix-studio-work {
  justify-content: flex-start;
  width: auto;
  min-width: 0;
  padding: 0.2rem 0.25rem;
  border-radius: var(--dsw-radius-sm, 8px);
  text-align: start;
  background: transparent;
}
.matrix-studio-work-actions {
  display: inline-flex;
  flex: none;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.1rem;
  margin-left: 0.35rem;
}
.matrix-studio-work-actions button {
  min-height: 1.55rem;
  padding: 0.12rem 0.42rem;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio button.matrix-studio-danger {
  color: var(--dsw-alias-state-error-primary);
}
.matrix-studio-rename {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.35rem;
  min-width: 0;
  padding: 0.45rem;
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--ms-accent-soft);
  box-shadow: inset 2.5px 0 0 var(--dsw-alias-link);
}
.matrix-studio-rename input {
  width: 100%;
  padding: 0.4rem 0.5rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-bg-base);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio-rename-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.25rem;
}
.matrix-studio-rename button {
  flex: none;
  min-height: 1.7rem;
  padding: 0.15rem 0.55rem;
  font-size: 12px;
}
.matrix-studio-work-title {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-width: 0;
  max-width: 100%;
  font-weight: 600;
}
.matrix-studio-work-title > button {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.matrix-studio-dot,
.matrix-studio-status::before {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 999px;
  background: var(--ms-status, var(--dsw-alias-label-tertiary));
  flex: none;
}
.matrix-studio-work[data-status="创作中"],
.matrix-studio-status[data-status="创作中"],
.matrix-studio-dot[data-status="创作中"] { --ms-status: var(--dsw-alias-state-business-primary); }
.matrix-studio-work[data-status="待确认"],
.matrix-studio-status[data-status="待确认"],
.matrix-studio-dot[data-status="待确认"] { --ms-status: var(--dsw-alias-state-warn-primary); }
.matrix-studio-work[data-status="已交付"],
.matrix-studio-status[data-status="已交付"],
.matrix-studio-dot[data-status="已交付"] { --ms-status: var(--dsw-alias-state-success-primary); }
.matrix-studio-work[data-status="待复核"],
.matrix-studio-status[data-status="待复核"],
.matrix-studio-dot[data-status="待复核"] { --ms-status: var(--dsw-alias-state-done-primary); }
.matrix-studio .matrix-studio-work:hover,
.matrix-studio .matrix-studio-work[aria-current="true"],
.matrix-studio .matrix-studio-work[aria-current="true"]:hover {
  background: transparent;
  box-shadow: none;
}
.matrix-studio .matrix-studio-work[aria-current="true"] {
  color: var(--dsw-alias-link);
}
.matrix-studio-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: center;
  text-align: center;
  gap: 0.35rem;
  width: min(100%, 18rem);
  padding: 1.5rem 0.75rem 1rem;
}
.matrix-studio-empty .matrix-studio-muted {
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.matrix-studio-empty-mark,
.matrix-studio-soon-mark,
.matrix-studio-stat-icon {
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 0.85rem;
}
.matrix-studio-empty-mark,
.matrix-studio-soon-mark {
  width: 3.15rem;
  height: 3.15rem;
  margin-bottom: 0.2rem;
  color: var(--dsw-alias-link);
  background: var(--ms-accent-soft);
}
.matrix-studio-soon-mark[data-tone="media"] {
  color: var(--dsw-alias-state-done-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 16%, transparent);
}
.matrix-studio-soon-mark[data-tone="stock"] {
  color: var(--dsw-alias-state-success-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 16%, transparent);
}
.matrix-studio-soon-mark[data-tone="office"] {
  color: var(--dsw-alias-button-info-fill);
  background: color-mix(in srgb, var(--dsw-alias-button-info-fill) 16%, transparent);
}
.matrix-studio-soon-mark[data-tone="commerce"] {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, transparent);
}
.matrix-studio button.matrix-studio-primary {
  flex: none;
  color: var(--dsw-alias-label-on-color);
  background: var(--dsw-alias-button-info-fill);
  font-weight: 600;
  white-space: nowrap;
  border-radius: 999px;
  box-shadow: inset 0 1px 0 color-mix(in srgb, white 24%, transparent);
}
.matrix-studio button.matrix-studio-primary:hover {
  color: var(--dsw-alias-label-on-color);
  background: var(--dsw-alias-button-info-hover);
}
.matrix-studio-page {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.85rem;
  min-height: 0;
  padding-top: 0.95rem;
}
.matrix-studio-page > .matrix-studio-empty {
  flex: 1 1 auto;
  justify-content: center;
}
.matrix-studio-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13.5rem, 1fr));
  gap: 0.7rem;
}
.matrix-studio-stat {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin: 0;
  padding: 0.85rem 0.9rem 0.95rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent), transparent 42%),
    var(--dsw-alias-bg-base);
}
.matrix-studio-stat[data-state="unavailable"] {
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, transparent), transparent 46%),
    var(--dsw-alias-bg-base);
}
.matrix-studio-stat header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
}
.matrix-studio-stat p {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.55;
}
.matrix-studio-stat-icon {
  width: 1.85rem;
  height: 1.85rem;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-stat[data-state="unavailable"] .matrix-studio-stat-icon {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
}
.matrix-studio-badge {
  margin-left: auto;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--dsw-alias-state-warn-label);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, transparent);
}
.matrix-studio-search {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
  padding: 0.22rem 0.22rem 0.22rem 0.7rem;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  transition: border-color 140ms ease, box-shadow 140ms ease;
}
.matrix-studio-search:focus-within {
  border-color: color-mix(in srgb, var(--dsw-alias-link) 55%, var(--dsw-alias-border-l2));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-link) 18%, transparent);
}
.matrix-studio-search > .matrix-studio-glyph {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio input {
  flex: 1 1 auto;
  width: auto;
  min-width: 0;
  margin: 0;
  padding: 0.4rem 0.15rem;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 0;
  border-radius: 0;
}
.matrix-studio input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-search input:focus-visible {
  outline: none;
}
.matrix-studio-result {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
  min-width: 0;
  padding: 0.9rem 0.95rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.matrix-studio-result-head {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-weight: 600;
  line-height: 1.45;
}
.matrix-studio-result-head .matrix-studio-glyph {
  margin-top: 0.15rem;
  color: var(--dsw-alias-link);
}
.matrix-studio [data-adapter="unavailable"] {
  margin: 0;
  padding: 0.55rem 0.7rem;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}
.matrix-studio-kept {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 16%, transparent);
}
.matrix-studio-kept .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(16rem, 0.85fr);
  gap: 0.85rem;
  align-items: start;
  min-width: 0;
}
.matrix-studio[data-layout="stack"] .matrix-studio-canvas {
  grid-template-columns: minmax(0, 1fr);
}
.matrix-studio-note {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  min-width: 0;
}
.matrix-studio-cover {
  min-height: 6.5rem;
  padding: 0.45rem;
  border-radius: var(--dsw-radius-md, 12px);
  background:
    linear-gradient(145deg, var(--ms-accent-soft), transparent 62%),
    color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-block-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
  margin: 0;
  font: inherit;
}
.matrix-studio-block-wrap[data-kind="title"] .matrix-studio-block {
  font-size: 1.05rem;
  font-weight: 600;
}
.matrix-studio-block {
  justify-content: flex-start;
  width: 100%;
  padding: 0.4rem 0.55rem;
  text-align: left;
  white-space: pre-wrap;
}
.matrix-studio-block[aria-pressed="true"] {
  background: var(--ms-accent-soft);
  box-shadow: inset 2px 0 0 var(--dsw-alias-link);
}
.matrix-studio-suggest {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  margin: 0;
  padding: 0.55rem 0.65rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: color-mix(in srgb, var(--dsw-alias-link) 12%, transparent);
}
.matrix-studio-suggest p {
  margin: 0;
}
.matrix-studio-suggest[data-state="stale"] {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
}
.matrix-studio-talk {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  min-width: 0;
  padding: 0.9rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.matrix-studio-transcript {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.matrix-studio-transcript p {
  margin: 0;
  padding: 0.5rem 0.65rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.matrix-studio-transcript p[data-role="assistant"] {
  background: var(--ms-accent-soft);
}
.matrix-studio-quote {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.25rem 0.35rem 0.25rem 0.7rem;
  border-radius: 999px;
  background: var(--ms-accent-soft);
}
.matrix-studio-quote > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.matrix-studio-ask {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}
.matrix-studio-ask > span {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio textarea {
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0.55rem 0.7rem;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 8px);
  resize: vertical;
}
.matrix-studio textarea::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.matrix-studio-sheet {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem 1.05rem 1.05rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background:
    linear-gradient(180deg, var(--ms-accent-soft), transparent 2.6rem),
    var(--dsw-alias-bg-base);
}
.matrix-studio-sheet h2,
.matrix-studio-sheet h3 {
  margin: 0;
  font: inherit;
}
.matrix-studio-sheet h2 {
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.35;
}
.matrix-studio-sheet-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 0.35rem 0.85rem;
}
.matrix-studio-sheet-head h2 {
  flex: 0 1 auto;
  min-width: 0;
}
.matrix-studio-sheet-head .matrix-studio-work-actions {
  padding-right: 0;
}
.matrix-studio-sheet h3 {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}
.matrix-studio-chip,
.matrix-studio-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  font-size: 12px;
  line-height: 1.4;
}
.matrix-studio-chip {
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-status {
  padding-left: 0.45rem;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--ms-status, var(--dsw-alias-label-tertiary)) 14%, transparent);
}
.matrix-studio-evidence-block {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.matrix-studio-evidence {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
}
.matrix-studio-evidence li {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  padding: 0.55rem 0.7rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent);
}
.matrix-studio-evidence .matrix-studio-glyph {
  margin-top: 0.15rem;
  color: var(--dsw-alias-link);
}
.matrix-studio-note {
  max-width: 40rem;
}
.matrix-studio-soon {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  min-height: 12rem;
  overflow: auto;
  padding: 1.15rem 1.2rem 1.25rem;
}
.matrix-studio-soon-hero {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}
.matrix-studio-soon-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}
.matrix-studio-soon-hero .matrix-studio-soon-mark {
  margin-bottom: 0;
}
.matrix-studio-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  margin: 0;
  padding: 0.55rem 0.65rem;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 35%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-alert .matrix-studio-glyph {
  margin-top: 0.15rem;
  color: var(--dsw-alias-state-warn-primary);
}
.matrix-studio-skeletons {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.matrix-studio-skeletons span {
  display: block;
  height: 2.7rem;
  border-radius: var(--dsw-radius-md, 12px);
  background: linear-gradient(
    90deg,
    var(--dsw-alias-bg-skeleton) 0%,
    color-mix(in srgb, var(--dsw-alias-label-primary) 8%, var(--dsw-alias-bg-skeleton)) 45%,
    var(--dsw-alias-bg-skeleton) 100%
  );
  background-size: 200% 100%;
  animation: matrix-studio-shimmer 1.15s ease-in-out infinite;
}
@keyframes matrix-studio-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
.matrix-studio-page {
  animation: matrix-studio-in 180ms ease;
}
@keyframes matrix-studio-shimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}
.matrix-studio-qr {
  width: 11.5rem;
  height: 11.5rem;
  object-fit: contain;
  border-radius: var(--dsw-radius-sm, 8px);
  background: #fff;
}
.matrix-studio-notes {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.matrix-studio-note-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  padding: 0.85rem 0.9rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.matrix-studio-note-card p,
.matrix-studio-preview p {
  margin: 0;
}
.matrix-studio-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 0.8rem;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.matrix-studio-preview {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.75rem 0.8rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, var(--dsw-alias-bg-base));
}
.matrix-studio button:disabled {
  opacity: 0.45;
}
.matrix-studio-fields {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.7rem;
  max-width: 28rem;
}
.matrix-studio-fields label,
.matrix-studio-cover-picker {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.3rem;
  font-weight: 600;
}
.matrix-studio-fields fieldset {
  border: 0;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.7rem;
}
.matrix-studio-fields legend {
  font-weight: 650;
  padding: 0;
}
.matrix-studio-fields label.matrix-studio-check {
  flex-direction: row;
  align-items: center;
  gap: 0.45rem;
  font-weight: 500;
}
.matrix-studio-fields label.matrix-studio-check input {
  width: auto;
}
.matrix-studio-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  margin-top: 1.15rem;
}
.matrix-studio-section h3 {
  margin: 0;
  font-size: 0.95rem;
}
.matrix-studio-fields input,
.matrix-studio-cover-picker input {
  width: min(100%, 24rem);
  padding: 0.45rem 0.7rem;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
}
.matrix-studio [data-draft="ready"],
.matrix-studio [data-draft="closed"] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  margin-top: 0.85rem;
}
@media (prefers-reduced-motion: reduce) {
  .matrix-studio,
  .matrix-studio * {
    animation: none !important;
    transition: none !important;
  }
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