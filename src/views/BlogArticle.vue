<script setup>
import { useArticleStore } from '@/stores/UseArticles'
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
const articleStore = useArticleStore()
onMounted(() => {
  articleStore.fetchArticles()
})
console.log(articleStore)
</script>
<template>
  <section>
    <div v-if="articleStore.loading">
      <p>chargement...</p>
    </div>
    <div v-else class="blog">
      <div class="container">
        <div class="box" v-for="article in articleStore.articles" :key="article.id">
          <img :src="`${article.image}`" :alt="`${article.name}`" loading="lazy" />
          <h3>
            <RouterLink :to="`/article/${article.id}`" class="link">
              {{ article.name }}
            </RouterLink>
          </h3>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
button {
  width: 100%;
  height: 40px;
  border: none;
  margin: 10px 0;
  font-size: 1.2rem;
}
button a{
  color: #000;
}
.blog header {
  padding: 20px 0;
  color: #fff;
}
img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
section {
  width: 70%;
  margin-top: 20px;
}
.box {
  background: #fff;
  box-shadow: 0 0 5px #8381817a;
}
h3 {
  padding: 10px 3px;
}
h3 a {
  color: #000;
}
.container {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 10px;
  justify-content: stretch;
}
</style>
