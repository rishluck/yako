/* Everything you are likely to edit lives here.
   Change a value and the page updates everywhere. */
window.GAME = {
  // The game's name (4 to 6 letters fit the hero best), its one-character mark, and the city it is set in.
  // For search results, also change <title> and the description in index.html.
  name: 'YAKO', kanji: '夜', city: 'Hakuya',
  releaseDate: 'Coming soon',
  prices: { standard: 'Price to be announced', deluxe: 'Price to be announced' },

  // Store links per platform. While a link is empty, the button explains that it is not connected.
  stores: { PC: '', PlayStation: '', Xbox: '' },
  // Address of a mailing-list service that accepts a POST with an "email" field.
  newsletter: '',
  social: { Discord: '', YouTube: '', X: '', Twitch: '' },

  // Put images in assets/img/ and add the path here, e.g. hero: 'assets/img/hero.png'.
  // Figures: transparent PNG/WebP, portrait. Weapons: transparent, wide. World: wide, at least 2400px.
  // While a path is empty, the drawn artwork is shown.
  images: {
    ren: 'assets/img/ren.webp', tetsu: 'assets/img/tetsu.webp', ito: 'assets/img/ito.webp', akane: 'assets/img/akane.webp',
    katana: 'assets/img/katana.webp', naginata: 'assets/img/naginata.webp', kanabo: 'assets/img/kanabo.webp', yumi: 'assets/img/yumi.webp',
    gate: 'assets/img/gate.webp', market: 'assets/img/market.webp', shrine: 'assets/img/shrine.webp', foundry: 'assets/img/foundry.webp', core: 'assets/img/core.webp'
  },
  // Small versions for the character and weapon buttons: square heads, wide weapons.
  thumbs: {
    ren: 'assets/img/thumb/ren.webp', tetsu: 'assets/img/thumb/tetsu.webp', ito: 'assets/img/thumb/ito.webp', akane: 'assets/img/thumb/akane.webp',
    katana: 'assets/img/thumb/katana.webp', naginata: 'assets/img/thumb/naginata.webp', kanabo: 'assets/img/thumb/kanabo.webp', yumi: 'assets/img/thumb/yumi.webp'
  }
};
