import { createApp } from 'vue'

import App from './App.vue'
import FoodItem from './components/FoodItem.vue'
import HobbyItem from './components/HobbyItem.vue'

const app = createApp(App)
app.component('food-item', FoodItem)
app.component('hobby-item', HobbyItem)
app.mount('#app')
