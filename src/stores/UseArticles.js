import { defineStore } from 'pinia'

export const useArticleStore = defineStore('articleStore', {
  state: () => ({
    articles: [],
    loading: false,
    error: null,
  }),

  getters: {
    getArticle: (state) => state.articles,
  },

  actions: {
    async fetchArticles() {
      this.loading = true
      this.error = null
      try {
        const response = await fetch('https://dummyjson.com/recipes')

        if (!response.ok) {
          throw new Error('Impossible de joindre le serveur')
        }

        const data = await response.json()
        this.articles = data.recipes
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
       async fetchArticlesId(id) {
      this.loading = true
      this.error = null
      try {
        const response = await fetch(`https://dummyjson.com/recipes/${id}`)

        if (!response.ok) {
          throw new Error('Impossible de joindre le serveur')
        }

        const data = await response.json()
        this.articles = data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
  },
})
