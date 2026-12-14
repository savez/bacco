// Unica fonte dei dati della landing.
const repo = 'https://github.com/savez/bacco'

export const meta = {
  appName: 'Bacco',
  appUrl: 'https://bacco-8in8.onrender.com',
  githubUrl: repo,
  releasesUrl: `${repo}/releases`,
  contributingUrl: `${repo}/blob/main/CONTRIBUTING.md`,
  securityUrl: `${repo}/blob/main/SECURITY.md`,
  licenseUrl: `${repo}/blob/main/LICENSE`,
  issuesUrl: `${repo}/issues/new/choose`,
  starsUrl: `${repo}/stargazers`,
  authorHandle: '@savez',
  authorUrl: 'https://github.com/savez',
  supportUrl: 'https://buymeacoffee.com/goeokwihgz',
  substackUrl: 'https://smzstudio.substack.com',
  version: import.meta.env.PUBLIC_APP_VERSION ?? 'dev',
}

// I progetti di @savez: stessa lista, stesso ordine, nel footer di tutte e tre
// le landing (nonAbbocco, bacco, fidality-card). Se ne aggiungi uno, aggiungilo
// anche nelle altre due.
export const projects = [
  {
    id: 'nonabbocco',
    name: 'NonAbbocco',
    url: 'https://nonabbocco.smzstudio.it/',
    icon: 'progetti/nonabbocco.png',
  },
  {
    id: 'bacco',
    name: 'Bacco',
    url: 'https://bacco.smzstudio.it/',
    icon: 'progetti/bacco.svg',
  },
  {
    id: 'fidelity-card',
    name: 'Fidelity Card',
    url: 'https://fidality-card.smzstudio.it/',
    icon: 'progetti/fidelity-card.svg',
  },
]
