// 🎶 Background music element (playback controlled by the sound UI)
const music = document.getElementById('bg-music');

// Sound control elements
const soundToggle = document.getElementById('sound-toggle');
const soundRestart = document.getElementById('sound-restart');

function updateSoundButton() {
	if (!soundToggle) return;
	if (music && !music.paused) {
		soundToggle.textContent = '⏸';
		soundToggle.setAttribute('aria-pressed','true');
	} else {
		soundToggle.textContent = '▶';
		soundToggle.setAttribute('aria-pressed','false');
	}
}

if (soundToggle) {
	soundToggle.addEventListener('click', () => {
		if (!music) return;
		if (music.paused) {
			music.play();
		} else {
			music.pause();
		}
		updateSoundButton();
	});
}

if (soundRestart) {
	soundRestart.addEventListener('click', () => {
		// Restart the background music (Coldplay - Sparks)
		if (!music) return;
		try {
			music.currentTime = 0;
			music.play();
			updateSoundButton();
		} catch (e) {
			console.warn('Could not restart background music:', e);
		}
	});
}

// initialize button state
setTimeout(updateSoundButton, 100);

// 🎬 GIF Array for no button
const gifArray = [
'cat-tongue.gif',
'cat-tease.gif',
'bubu-dudu.gif',
'bleh-mochi.gif',
// Add more GIF links here like:
];
let currentGifIndex = 0;
const proposalGifImg = document.getElementById('proposal-gif-img');






// 😏 Proposal logic
let isYesClicked = false;

function revealProposal() {
	document.getElementById('proposal-box').classList.remove('hidden');
	// Ensure background music does not start when revealing the proposal
	if (music && !music.paused) {
		music.pause();
		updateSoundButton();
	}
}


function yesAnswer() {
	isYesClicked = true;
	proposalGifImg.src = 'https://media.tenor.com/CnP64S7lszwAAAAi/meme-cat-cat-meme.gif';

	// Play yes sound (MP4 or other audio container)
	const yesSound = document.getElementById('yes-sound');
	if (yesSound) {
		try {
			yesSound.currentTime = 0;
			yesSound.play();
		} catch (e) {
			console.warn('Could not play yes sound:', e);
		}
	}

	// Reset no button to normal position
	const noBtn = document.getElementById('no-btn');
	if (noBtn) {
		noBtn.style.position = 'relative';
		noBtn.style.left = '0';
		noBtn.style.top = '0';
	}

	alert('Yeheyyyyy!!!');
}


function noAnswer() {
// Don't move button if yes was already clicked
if (isYesClicked) return;

// Play AYAW sound
const noSound = document.getElementById('no-sound');
if (noSound) {
	try {
		noSound.currentTime = 0;
		noSound.play();
	} catch (e) {
		console.warn('Could not play no-sound:', e);
	}
}

// Change GIF
currentGifIndex = (currentGifIndex + 1) % gifArray.length;
proposalGifImg.src = gifArray[currentGifIndex];

const noBtn = document.getElementById('no-btn');
const proposalSection = document.querySelector('.proposal');

const maxX = proposalSection.clientWidth - noBtn.offsetWidth;
const maxY = proposalSection.clientHeight - noBtn.offsetHeight;

noBtn.style.position = 'absolute';
noBtn.style.left = Math.random() * maxX + 'px';
noBtn.style.top = Math.random() * maxY + 'px';
noBtn.classList.add('pop');
setTimeout(() => {
noBtn.classList.remove('pop');
}, 200);
}


// 📸 Fullscreen gallery zoom with swipe functionality
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const galleryImages = Array.from(document.querySelectorAll('#gallery img'));
const mainGalleryImg = document.getElementById('main-gallery-img');
const currentImageSpan = document.getElementById('current-image');
const totalImagesSpan = document.getElementById('total-images');
const galleryContainer = document.getElementById('gallery-container');

let currentImageIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

// Set total images count
totalImagesSpan.textContent = galleryImages.length;

// Click on main gallery image to open fullscreen
mainGalleryImg.addEventListener('click', (e) => {
lightboxImg.src = mainGalleryImg.src;
lightbox.classList.remove('hidden');
});

// Gallery swipe functionality for main display
galleryContainer.addEventListener('touchstart', (e) => {
touchStartX = e.changedTouches[0].screenX;
}, false);

galleryContainer.addEventListener('touchend', (e) => {
touchEndX = e.changedTouches[0].screenX;
handleGallerySwipe();
}, false);

function handleGallerySwipe() {
const swipeThreshold = 50;
if (touchStartX - touchEndX > swipeThreshold) {
nextGalleryImage(); // Swiped left
}
if (touchEndX - touchStartX > swipeThreshold) {
previousGalleryImage(); // Swiped right
}
}

function previousGalleryImage() {
	const newIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
	animateGalleryChange(newIndex, 'right');
}

function nextGalleryImage() {
	const newIndex = (currentImageIndex + 1) % galleryImages.length;
	animateGalleryChange(newIndex, 'left');
}

function updateMainGallery() {
mainGalleryImg.src = galleryImages[currentImageIndex].src;
currentImageSpan.textContent = currentImageIndex + 1;
}

// Animated transition between gallery images
function animateGalleryChange(newIndex, direction) {
	if (!mainGalleryImg) return;
	currentImageIndex = newIndex;
	mainGalleryImg.src = galleryImages[currentImageIndex].src;
	currentImageSpan.textContent = currentImageIndex + 1;
}

// Click on lightbox image to close
lightbox.addEventListener('click', (e) => {
if (e.target === lightbox) {
lightbox.classList.add('hidden');
}
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
if (!lightbox.classList.contains('hidden')) {
if (e.key === 'ArrowLeft') previousLightboxImage();
if (e.key === 'ArrowRight') nextLightboxImage();
if (e.key === 'Escape') lightbox.classList.add('hidden');
}
});

// Touch/Swipe navigation for lightbox
lightbox.addEventListener('touchstart', (e) => {
touchStartX = e.changedTouches[0].screenX;
}, false);

lightbox.addEventListener('touchend', (e) => {
touchEndX = e.changedTouches[0].screenX;
handleLightboxSwipe();
}, false);

function handleLightboxSwipe() {
const swipeThreshold = 50;
if (touchStartX - touchEndX > swipeThreshold) {
nextLightboxImage(); // Swiped left
}
if (touchEndX - touchStartX > swipeThreshold) {
previousLightboxImage(); // Swiped right
}
}

function previousLightboxImage() {
currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
lightboxImg.src = galleryImages[currentImageIndex].src;
}

function nextLightboxImage() {
currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
lightboxImg.src = galleryImages[currentImageIndex].src;
}