const app = Vue.createApp({
  data() {
    return {
      message: "CSS and Javascript in their own folders/files"
    }
  }
})
app.mount('#app')

const appVfor = Vue.createApp({
  data() {
    return {
      manyFoods: [
        'https://www.w3schools.com/vue/img_burrito.svg',
        'https://www.w3schools.com/vue/img_salad.svg',
        'https://www.w3schools.com/vue/img_cake.svg',
        'https://www.w3schools.com/vue/img_soup.svg',
        'https://www.w3schools.com/vue/img_fish.svg',
        'https://www.w3schools.com/vue/img_pizza.svg',
        'https://www.w3schools.com/vue/img_rice.svg'
      ]
    }
  }
})
appVfor.mount('#app-vfor')
