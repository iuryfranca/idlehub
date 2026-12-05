export const REPO = 'https://github.com/iuryfranca/idlehub';
export const RELEASES = `${REPO}/releases`;
export const DOWNLOAD = `${REPO}/releases/latest`;
export const ISSUES = `${REPO}/issues`;
// macOS: porte do xinnaider (PR #1, dez/2026). Ainda sem .dmg publicado; o README explica como gerar e abrir.
export const MAC_PR = `${REPO}/pull/1`;
export const MAC_GUIDE = `${REPO}#baixar-e-abrir`;
export const MAC_AUTHOR = { name: 'xinnaider', url: 'https://github.com/xinnaider' };
// Microsoft Store: publicado em nov/2026 (Store ID 9PLXW446BSRK).
export const STORE = 'https://apps.microsoft.com/detail/9PLXW446BSRK';
export const CLONE = 'git clone https://github.com/iuryfranca/idlehub.git\ncd idlehub\nnpm install\nnpm start';
export const base = import.meta.env.BASE_URL;
