// Paths to all the "no!" images / gifs.
const images = [
	'images/no1.png',
	'images/no2.jpg',
	'images/no3.jpg',
	'images/no4.jpeg',
	'images/no5.gif'
];

/**
 * Gets the path to a no! image.
 */

export function getImagePath() {
	return images[Math.floor(Math.random() * images.length)];
}
