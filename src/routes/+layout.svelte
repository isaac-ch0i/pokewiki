<script>
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Nav from '../components/nav.svelte';
	let { children } = $props();
</script>
<div class="px-8 max w-6xl mx-auto">
	<Nav></Nav>
</div>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
