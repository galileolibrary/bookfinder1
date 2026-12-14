// Galileo's settings. Everything that makes this school's page different from
// another school's lives here. The shared page, styling and search engine come
// from the core folder.
window.BOOKFINDER_CONFIG = {
  title: 'Find a Book',
  eyebrow: 'Library Catalog · Find Your Next Read',
  logo: 'logo.png',
  logoAlt: 'Galileo Lions logo',
  colors: {
    '--lamp-green': '#5b21b6',
    '--lamp-green-dark': '#2e1065',
    '--brass': '#f97316',
    '--brass-bright': '#fb923c'
  },
  showUnavailableTab: true,
  catalogUrl: 'https://galileolibrary.github.io/bookfinder-data/galileo/catalog.json',
  // Shelf list. In testing this sits next to the page. In production it will
  // point at the central data repo.
  availabilityUrl: 'https://galileolibrary.github.io/bookfinder-data/galileo/availability.json'
};
