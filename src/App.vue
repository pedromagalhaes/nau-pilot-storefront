<script setup lang="ts">
import { computed, ref } from 'vue'
const catalogue = ['Pocket notebook', 'Graph paper', 'Ink pen']
const query = ref('')
const products = computed(() =>
  catalogue.filter((name) => name.toLowerCase().includes(query.value.trim().toLowerCase())),
)
</script>
<template>
  <main>
    <h1>Fern Stationery</h1>
    <label for="search">Search the catalogue</label>
    <input id="search" v-model="query" type="search" placeholder="Try Ink pen" />
    <ul v-if="products.length">
      <li v-for="name in products" :key="name">{{ name }}</li>
    </ul>
    <p v-else role="status">No products found.</p>
    <button v-if="query" type="button" @click="query = ''">Clear search</button>
  </main>
</template>
<style>
body {
  margin: 0;
  font: 1rem/1.6 system-ui;
  background: #f7f6ef;
  color: #173d35;
}
main {
  max-width: 32rem;
  margin: 8vh auto;
  padding: 1.5rem;
}
input,
button {
  font: inherit;
  border: 1px solid;
  border-radius: 0.4rem;
  padding: 0.6rem 1rem;
}
input {
  width: 100%;
  margin-top: 0.4rem;
  color: inherit;
}
button {
  background: #173d35;
  color: white;
  cursor: pointer;
}
ul {
  padding: 0;
  list-style: none;
}
li {
  padding: 1rem 0;
  border-bottom: 1px solid #becbc4;
}
</style>
