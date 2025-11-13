<script setup></script>

<template>
  <header>
    <a href="#" class="title">Recettes Faciles</a>
    <nav>
      <ul>
        <li><RouterLink to="/">Acceuil</RouterLink></li>
        <li><RouterLink to="/blog">Recettes</RouterLink></li>
      </ul>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
  <footer>
    <p>
      © 2025 Arsène. Tous droits réservés. Ce site, son contenu et ses éléments graphiques sont
      protégés par les lois sur la propriété intellectuelle. Toute reproduction, modification ou
      diffusion, partielle ou totale, est interdite sans autorisation écrite préalable.
    </p>
    <hr />
    <p>
      🇬🇧 Legal Notice – Copyright © 2025 Arsène. All rights reserved. This website, its content,
      and visual elements are protected under intellectual property laws. Any reproduction,
      modification, or distribution, in whole or in part, is prohibited without prior written
      consent.
    </p>
  </footer>
</template>

<style scoped>
.title {
  font-size: 2rem;
  color: #000;
}
header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 0 3px black;
}
nav {
  width: 30%;
  padding: 10px;
}
nav ul {
  width: 100%;
  display: flex;
  justify-content: space-around;
}
a {
  font-size: 1.2rem;
}
main {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(
    90deg,
    rgba(20, 183, 247, 1) 2%,
    rgba(87, 199, 133, 1) 47%,
    rgba(191, 188, 161, 1) 95%
  );
  padding-bottom: 20px;
}

footer {
  padding: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000;
  color: #ffffffb6;
  flex-wrap: wrap;
}
hr {
  width: 2px;
  height: 50px;
  background: #ffffff6b;
}
footer p {
  margin-left: 20px;
}

@media screen and (max-width: 692px) {
  footer hr {
    width: 70%;
    height: 1px;
    margin-top: 10px;
    margin-bottom: 10px;
  }
  header {
    flex-direction: column;
  }
  nav {
    width: 100%;
    justify-content: space-around;
  }
  nav ul{
    background: #8b888825;
    padding: 10px;
  }
  nav ul li a {
    font-size: 1rem;
    color: #000;
  }
  .title {
    font-size: 1.2rem;
    font-family: cursive;
    font-weight: bold;
  }
  header p{
    width: 100%;
    background: #000;
  }
}
</style>
