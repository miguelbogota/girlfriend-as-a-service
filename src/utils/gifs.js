export const noButtonGifs = [
  "/monkey.gif",
];

export function pickNextGif(gifs, currentGif) {
  if (gifs.length === 1) {
    return gifs[0];
  }

  const availableGifs = gifs.filter((gif) => gif !== currentGif);
  return availableGifs[Math.floor(Math.random() * availableGifs.length)];
}
