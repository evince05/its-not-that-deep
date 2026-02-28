// Paths to all the "no!" images / gifs.
const images = ['images/no1.jpg'];

/**
 * Gets the path to a no! image.
 */

export function getImagePath() {
	return images[Math.floor(Math.random() * images.length)];
}
