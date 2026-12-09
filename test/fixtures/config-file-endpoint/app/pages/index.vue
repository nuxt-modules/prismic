<script setup>
const { client } = usePrismic();
</script>

<template>
	<div id="endpoint">{{ client.documentAPIEndpoint }}</div>
</template>
