<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id
import { useArticleStore } from '@/stores/UseArticles'
import { onMounted } from 'vue'
const articleStore = useArticleStore()
onMounted(() => {
  articleStore.fetchArticlesId(id)
  console.log('article' + articleStore.fetchArticlesId(id))
})
</script>
<template>
  <section class="box_id">
    <img :src="`${articleStore.articles.image}`" alt="" />
    <h2>{{ articleStore.articles.name }}</h2>
    <hr />
    <ul>
      <h3>Ingredients</h3>
      <li v-for="value in articleStore.articles.ingredients" :key="value.id">
        {{ value }}
      </li>
    </ul>
    <ul>
      <h3>Instructions</h3>
      <li v-for="value in articleStore.articles.instructions" :key="value.id">
        {{ value }}
      </li>
    </ul>
    <ul>
      <h3>Indication</h3>
      <li>Temps : {{ articleStore.articles.prepTimeMinutes }} minutes</li>
      <li>Temps de cuisson : {{ articleStore.articles.prepTimeMinutes }} minutes</li>
      <li>Pour :{{ articleStore.articles.servings }} personnes</li>
      <li>Temps : {{ articleStore.articles.rating }} minutes</li>
    </ul>
    <button>
        <RouterLink to="/blog" class="link"> Voir toutes les recettes</RouterLink>
      </button>
  </section>
</template>
<style scoped>
img {
  height: 400px;
}
.box_id {
  color: #FFF;
  width: 70%;
  padding: 20px;
}
ul {
  padding-left: 10px;
}
li {
  list-style: disc;
}
</style>
