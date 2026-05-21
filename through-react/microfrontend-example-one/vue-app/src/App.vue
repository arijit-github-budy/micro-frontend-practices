<template>
  <div class="vue-app">
    <h1>{{ message }}</h1>
    <p>Vue micro-frontend {{PORT}} par chal raha hai </p>
    <button @click="updateMessage">Click me!</button>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'App',
  setup() {
    const message = ref("Hello Vue! Welcome");
    const PORT=3003
    
    const updateMessage = () => {
      message.value = "Button clicked! Vue is working!";
    };
    
    return { 
      PORT,
      message,
      updateMessage 
    };
  },
};
</script>

<style scoped>
.vue-app {
  font-family: Arial, sans-serif;
  padding: 20px;
  text-align: center;
}

h1 {
  color: #42b883;
}

button {
  margin-top: 10px;
  padding: 10px 20px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #35a372;
}
</style>