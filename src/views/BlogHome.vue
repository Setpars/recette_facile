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
      <header>
        <p>
          🇫🇷 <span>Bienvenue sur notre site ! </span> Nous sommes ravis de vous accueillir. Explorez
          nos contenus, découvrez nos services, et n’hésitez pas à nous contacter pour toute
          question ou suggestion. Votre satisfaction est notre priorité.
        </p>
        <p>
          🇬🇧 <span>Welcome to our website!</span> We’re delighted to have you here. Feel free to
          browse our content, explore our services, and reach out with any questions or feedback.
          Your satisfaction is our top priority.
        </p>
      </header>
      <div class="container">
        <div class="box" v-for="article in articleStore.articles.slice(0, 6)" :key="article.id">
          <img :src="`${article.image}`" :alt="`${article.name}`" loading="lazy" />
          <h3>
            <RouterLink :to="`/article/${article.id}`" class="link">
              {{ article.name }}
            </RouterLink>
          </h3>
        </div>
      </div>
      <button>
        <RouterLink to="/blog" class="link"> Voir toutes les recettes</RouterLink>
      </button>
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
  background: #fff;
}
button a{
  color: #000;
}
.blog header {
  padding: 20px 0;
  color: #fff;
}
header p {
  margin: 20px;
  font-size: 1.3rem;
}
header p span {
  font-size: 2rem;
  font-weight: bold;
}
img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
section {
  width: 90%;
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

@media screen and (max-width: 692px){
  header{
    width: 100%;
  }
  header p{
    width: 100%;
    font-size: 1rem;
    margin: 0;
    margin-bottom: 20px;
  }
  header p span{
    font-size: 1rem;
  }
}
</style>
