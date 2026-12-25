/* Everything the client is likely to change lives here. Prices are examples. */
window.SHOP = {
  name: 'Your Shop Name',
  sizes: [
    { id: 'mini', label: 'Mini', max: 3, price: 24, note: '1 to 3 letters' },
    { id: 'midi', label: 'Midi', max: 6, price: 29, note: '4 to 6 letters' },
    { id: 'maxi', label: 'Maxi', max: 10, price: 34, note: '7 to 10 letters' }
  ],
  secondName: 10,
  extraCord: 4,
  maxCords: 4,
  letters: [
    ['cream', 'Cream', '#F6EBD3'], ['white', 'White', '#FDFDFB'], ['butter', 'Butter', '#FBD75B'],
    ['tangerine', 'Tangerine', '#F58634'], ['coral', 'Coral', '#F2675C'], ['cherry', 'Cherry', '#CC2338'],
    ['rose', 'Rose', '#F7A9BE'], ['fuchsia', 'Fuchsia', '#DF4A96'], ['lilac', 'Lilac', '#BBA2E3'],
    ['cobalt', 'Cobalt', '#2F58CC'], ['sky', 'Sky', '#8CC7EE'], ['mint', 'Mint', '#A5DEC2'],
    ['leaf', 'Leaf', '#3D9A57'], ['forest', 'Forest', '#1D5743'], ['caramel', 'Caramel', '#C07A3F'],
    ['cocoa', 'Cocoa', '#6A4030'], ['ink', 'Ink', '#2A2B31']
  ],
  /* id, name, main colour, second colour, weave */
  cords: [
    ['oat', 'Oat', '#E9DDC4', '#E9DDC4', 'plain'], ['snow-fleck', 'Snow and ink', '#F7F6F1', '#33353C', 'fleck'],
    ['butter', 'Butter', '#F7D25A', '#F7D25A', 'plain'], ['tangerine-check', 'Tangerine check', '#F07F2E', '#FFF4E4', 'check'],
    ['cherry-fleck', 'Cherry fleck', '#C42436', '#FFECEC', 'fleck'], ['rose-check', 'Rose check', '#F3A0B8', '#FFF6F6', 'check'],
    ['fuchsia', 'Fuchsia', '#D8438E', '#D8438E', 'plain'], ['lilac-fleck', 'Lilac fleck', '#B59BDF', '#FFFFFF', 'fleck'],
    ['cobalt-fleck', 'Cobalt fleck', '#2B51BF', '#E7EEFF', 'fleck'], ['sky-check', 'Sky check', '#7FBFE9', '#F8FCFF', 'check'],
    ['mint', 'Mint', '#9FD9BD', '#9FD9BD', 'plain'], ['forest-fleck', 'Forest fleck', '#1C5441', '#D9EBDD', 'fleck'],
    ['caramel-check', 'Caramel check', '#B87338', '#FBEFDB', 'check'], ['cocoa', 'Cocoa', '#5F392B', '#5F392B', 'plain'],
    ['ink-fleck', 'Ink fleck', '#2A2B31', '#E9E9EC', 'fleck']
  ],
  clips: [
    ['match', 'Matching colour', null, 0], ['silver', 'Silver', '#C3C7CD', 2], ['gold', 'Gold', '#DDB65A', 2]
  ],
  extras: [
    ['dividers', 'Round end beads', 0], ['phone', 'Phone loop', 0], ['pearls', 'Pearl trio', 1.5],
    ['star', 'Puffy star', 3], ['disc', 'Initial disc', 4], ['bow', 'Satin bow', 5]
  ],
  mixes: [
    ['Garden', ['leaf', 'butter', 'rose', 'cream']], ['Seaside', ['cobalt', 'sky', 'white', 'coral']],
    ['Sweets', ['rose', 'lilac', 'mint', 'butter']], ['Coffee', ['cocoa', 'cream', 'caramel']],
    ['Brights', ['cherry', 'tangerine', 'butter', 'leaf', 'cobalt', 'fuchsia']], ['One colour', ['cream']]
  ],
  sets: [
    { name: 'Allotment', a: 'OLIVE', la: ['leaf', 'butter', 'rose', 'cream', 'leaf'], cords: ['forest-fleck', 'oat'], clip: 'gold', x: ['dividers'] },
    { name: 'Pier End', a: 'FINN', la: ['cobalt', 'white', 'coral', 'sky'], cords: ['sky-check', 'cobalt-fleck'], clip: 'silver', x: ['star'] },
    { name: 'Pick and Mix', a: 'ELLIE', b: 'MAX', la: ['rose', 'lilac', 'mint', 'butter', 'rose'], lb: ['sky', 'butter', 'coral'], cords: ['lilac-fleck'], clip: 'match', x: ['dividers'] },
    { name: 'Second Coffee', a: 'JONAH', la: ['cream', 'caramel', 'cream', 'cocoa', 'cream'], cords: ['caramel-check', 'cocoa'], clip: 'gold', x: ['pearls'] },
    { name: 'Party Shoes', a: 'ROSA', la: ['white', 'white', 'white', 'white'], cords: ['fuchsia', 'rose-check'], clip: 'silver', x: ['bow'] },
    { name: 'Lost Property', a: 'ARLO', la: ['cherry', 'butter', 'cobalt', 'leaf'], cords: ['ink-fleck', 'butter'], clip: 'match', x: ['disc'] }
  ],
  themes: [
    { id: 'pine', label: 'Pine', ink: '#12403B', wall: '#DCE8D6', pop: '#F6CF57' },
    { id: 'cobalt', label: 'Cobalt', ink: '#1C3584', wall: '#D9E5FA', pop: '#FFB59E' },
    { id: 'plum', label: 'Plum', ink: '#46265F', wall: '#E9DFF5', pop: '#F9C04D' },
    { id: 'cocoa', label: 'Cocoa', ink: '#4B2B20', wall: '#F3DCD6', pop: '#9FD3C4' }
  ]
};
