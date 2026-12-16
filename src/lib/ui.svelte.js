export const ui = $state({ paletteOpen: false });

export function openPalette() {
  ui.paletteOpen = true;
}

export function closePalette() {
  ui.paletteOpen = false;
}
