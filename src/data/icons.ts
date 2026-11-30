export const icons = {
  excel: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 4h16v16H4z"/>
    <path d="M4 9h16M4 14h16M9 4v16M14 4v16"/>
  </svg>`,
  vba: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
  </svg>`,
  knime: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="3"/>
    <circle cx="5" cy="12" r="2"/>
    <circle cx="19" cy="12" r="2"/>
    <circle cx="12" cy="5" r="2"/>
    <circle cx="12" cy="19" r="2"/>
    <line x1="7" y1="12" x2="9" y2="12"/>
    <line x1="15" y1="12" x2="17" y2="12"/>
    <line x1="12" y1="7" x2="12" y2="9"/>
    <line x1="12" y1="15" x2="12" y2="17"/>
  </svg>`,
  word: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 4h16v16H4z"/>
    <polyline points="7 8 9.5 16 12 9 14.5 16 17 8"/>
  </svg>`,
  powerpoint: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 4h16v16H4z"/>
    <path d="M8 8h5a3 3 0 0 1 0 6H8v4"/>
  </svg>`,
  googleWorkspace: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 4h9l7 7v9H4z"/>
    <polyline points="13 4 13 11 20 11"/>
    <line x1="8" y1="15" x2="16" y2="15"/>
    <line x1="8" y1="18" x2="13" y2="18"/>
  </svg>`,
  figma: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/>
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"/>
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"/>
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/>
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"/>
  </svg>`,
  miro: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4.5 18l3.5-12 3 7.5 3-7.5 3.5 12"/>
    <line x1="7.5" y1="13.5" x2="14.5" y2="13.5"/>
  </svg>`,
  canva: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9"/>
    <path d="M16 8.5c-1-1-2.5-1.5-4-1.5a5.5 5.5 0 1 0 5 7.5"/>
  </svg>`,
  tableau: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <line x1="12" y1="3" x2="12" y2="21"/>
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="6" y1="5" x2="6" y2="9"/>
    <line x1="4" y1="7" x2="8" y2="7"/>
    <line x1="18" y1="15" x2="18" y2="19"/>
    <line x1="16" y1="17" x2="20" y2="17"/>
  </svg>`,
  paperclip: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>`,
  cornerPin: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M3 3h7v2H5v5H3V3z" fill="currentColor"/>
  </svg>`
};

export function getToolIcon(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('excel')) return icons.excel;
  if (lower.includes('vba')) return icons.vba;
  if (lower.includes('tableau')) return icons.tableau;
  if (lower.includes('knime')) return icons.knime;
  if (lower.includes('word')) return icons.word;
  if (lower.includes('powerpoint')) return icons.powerpoint;
  if (lower.includes('google') || lower.includes('workspace')) return icons.googleWorkspace;
  if (lower.includes('figma')) return icons.figma;
  if (lower.includes('miro')) return icons.miro;
  if (lower.includes('canva')) return icons.canva;
  return icons.excel;
}
