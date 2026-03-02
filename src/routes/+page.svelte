<script lang="ts">
	import { getImagePath } from '$lib';
	import PixelatedDiv from '$lib/components/PixelatedDiv.svelte';
	import { fade } from 'svelte/transition';
	// I put the hover/active styles here to keep the HTML section a bit cleaner
	const hoverStyles =
		'hover:border-l-yellow-700 hover:border-b-yellow-700 hover:border-t-yellow-100 hover:border-r-yellow-100 hover:bg-yellow-500 hover:scale-105' +
		'focus:border-l-yellow-700 focus:border-b-yellow-700 focus:border-t-yellow-100 focus:border-r-yellow-100 focus:bg-yellow-500 focus:scale-105';

	const activeStyles =
		'active:bg-yellow-600 disabled:border-t-yellow-300 disabled:border-r-yellow-300 disabled:border-b-yellow-700 disabled:border-l-yellow-700 disabled:bg-yellow-500 disabled:text-yellow-800 disabled:scale-100';

	const hoverStylesInput =
		'hover:border-t-green-300 hover:border-r-green-300 hover:border-b-green-700 hover:border-l-green-700 hover:bg-green-500';
	const activeStylesInput =
		'focus:border-t-green-300 focus:border-r-green-300 focus:border-b-green-700 focus:border-l-green-700 focus:bg-green-500';
	const errorStylesInput = 'border-b-red-600 border-l-red-600 border-r-red-200 border-t-red-200';

	const placeholders = [
		'"I failed my test today :("',
		'"My favorite team lost again"',
		'"I\'ve got so much work to do today"',
		'"My roommate is bothering me"',
		'"It\'s cold outside and I\'m upset about it"',
		'"I\'m gonna be late for class again"',
		'"I have so many midterms this week"',
		'"My crush didn\'t like my Instagram story"'
	];

	const moveOnTexts = ['Time to move on', 'Okay, we ball!', 'Yippee!'];

	const DEFAULT_BTN_TEXT = 'Is it that deep?';

	let isThinking = $state(false);
	let showPopup = $state(false);
	let invalidInput = $state(false);
	let loadingDots: string = $state('');
	let inputText: string = $state('');

	let imgSrc: string = $state('');
	let buttonText: string = $state(DEFAULT_BTN_TEXT);

	let errorInputStyles = $derived(invalidInput ? errorStylesInput : '');

	function getPlaceholder() {
		return placeholders[Math.floor(Math.random() * placeholders.length)];
	}

	async function generateLoadingDots(timer: number) {
		loadingDots = '';

		let intervalId = setInterval(() => {
			// Reset
			if (loadingDots.length == 3) {
				loadingDots = '';
			} else {
				loadingDots += '.';
			}
		}, 500);

		// Stop the dot interval once the timer runs out.
		setTimeout(() => {
			clearInterval(intervalId);
		}, timer);
	}

	function generateThinkingMessage(timer: number) {
		if (timer >= 10000) {
			return 'This is a tough one';
		} else if (timer >= 6000) {
			return 'Let me think';
		} else {
			return 'Thinking';
		}
	}

	/**
	 * Generates a random text for the "move on" button in the modal.
	 */

	function getMoveOnText() {
		return moveOnTexts[Math.floor(Math.random() * moveOnTexts.length)];
	}

	async function generateResponse() {
		isThinking = true;

		// Generate a random delay anywhere b/w 4.2s and 13.5s
		let timer = Math.floor(Math.random() * 9300) + 4200;
		buttonText = generateThinkingMessage(timer);
		generateLoadingDots(timer);

		setTimeout(() => {
			imgSrc = getImagePath();
			buttonText = DEFAULT_BTN_TEXT;
			isThinking = false;
			showPopup = true;
			inputText = '';
		}, timer);
	}
</script>

<!-- A beautiful, timeless background. -->
<div class="absolute z-0 h-dvh w-full">
	<img
		src="background.gif"
		alt="The calming hills of Sonoma County, California. Circa 1998."
		class="h-dvh w-full object-cover md:object-fill"
	/>
</div>

<!-- Center everything on the page, position it above the background -->
<div class="relative z-1 flex h-dvh flex-col items-center justify-center gap-y-8 md:gap-y-16">
	<div class="relative px-4">
		<!-- Layered text effect -->
		<h1
			class="text-border-2 font-pixel text-5xl font-semibold text-yellow-800 italic text-shadow-amber-100 md:text-8xl"
		>
			What's on your mind?
		</h1>
		<!-- I'm so happy with how this looks :) -->
		<h1
			class="text-border-2 absolute top-1 font-pixel text-5xl font-semibold text-yellow-600 italic text-shadow-amber-100 md:top-3 md:right-3 md:text-8xl"
		>
			What's on your mind?
		</h1>
	</div>

	<!-- Input field -->
	<div class="flex w-3/4 flex-col xl:max-w-1/2">
		<input
			onclick={() => (invalidInput = false)}
			type="text"
			placeholder={'e.g. ' + getPlaceholder()}
			class="h-16 w-full cursor-text border-4 border-t-green-200 border-r-green-200 border-b-green-600 border-l-green-600 bg-green-400 px-4 font-pixel text-2xl text-green-800 placeholder-green-600 focus:outline-none md:text-4xl lg:text-5xl {hoverStylesInput} {activeStylesInput} {errorInputStyles}"
			bind:value={inputText}
		/>
		<!-- Error message -->
		{#if invalidInput}
			<h1 class="relative top-2 font-pixel text-3xl text-red-800 md:text-4xl">
				Please enter a message in the input box.
			</h1>
		{/if}
	</div>

	<!-- Ze button -->
	<button
		onclick={() => {
			if (inputText && inputText.trim()) {
				generateResponse();
			} else {
				invalidInput = true;
			}
		}}
		disabled={isThinking}
		class="w-4/5 border-4 border-t-yellow-200 border-r-yellow-200 border-b-yellow-600 border-l-yellow-600 bg-yellow-400 py-2 font-pixel text-4xl font-medium text-yellow-900 focus:outline-none md:w-1/2 md:px-12 md:py-4 xl:w-1/3 {hoverStyles} lg:text-6xl {activeStyles}"
	>
		{#if isThinking}
			{buttonText}{loadingDots}
		{:else}
			{buttonText}
		{/if}
	</button>

	<!-- Modal -->
	{#if showPopup}
		<!-- Black transparent overlay -->
		<div class="absolute mx-auto h-dvh w-full bg-black/30">
			<!-- Kick everything up to z-10 -->
			<div class="z-10 flex min-h-dvh flex-col items-center justify-center">
				<!-- Parent wrapper for the modal -->
				<div class="relative w-3/4 py-16 md:w-1/2">
					<PixelatedDiv>
						<div class="min-h-[50vh] py-4" transition:fade>
							<button
								onclick={() => (showPopup = false)}
								class="absolute left-5 font-pixel text-5xl text-amber-900 hover:text-amber-700"
								>x</button
							>
							<div class="mx-auto flex w-full flex-col items-center gap-y-8">
								<h1 class="font-pixel text-4xl text-amber-800 md:text-6xl">Is it that deep?</h1>
								<img
									src={imgSrc}
									class="h-auto max-h-1/2 w-3/4 max-w-3/4 border-4 border-t-green-200 border-r-green-200 border-b-green-600 border-l-green-600 object-cover md:w-1/2 md:max-w-1/2"
									alt="No! It's not that deep!"
								/>
								<h1 class="font-pixel text-3xl text-amber-700 md:text-4xl lg:text-5xl">
									It's not that deep :)
								</h1>
								<button
									class="border-4 border-t-green-200 border-r-green-200 border-b-green-600 border-l-green-600 bg-green-400 px-8 py-4 font-pixel text-4xl text-green-700 {hoverStylesInput} {activeStylesInput} md:text-5xl"
									onclick={() => (showPopup = false)}
								>
									{getMoveOnText()}
								</button>
							</div>
						</div>
					</PixelatedDiv>
				</div>
			</div>
		</div>
	{/if}
</div>
