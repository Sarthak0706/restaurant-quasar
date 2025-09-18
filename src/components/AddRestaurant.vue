<template>
  <div class="q-pa-md">
    <HeaderPage />

    <!-- Carousel instead of static images -->
    <q-carousel
      animated
      v-model="slide"
      navigation
      infinite
      height="500px"
      class="q-mb-lg"
      transition-prev="fade"
    >
      <q-carousel-slide :name="1" :img-src="require('@/assets/img2.jpg')" />
      <q-carousel-slide :name="2" :img-src="require('@/assets/img3.jpg')" />
      <q-carousel-slide :name="3" :img-src="require('@/assets/img4.jpg')" />
      <q-carousel-slide :name="4" :img-src="require('@/assets/img5.jpg')" />
      <q-carousel-slide :name="5" :img-src="require('@/assets/img6.jpg')" />
    </q-carousel>

    <h1 class="text-h5 q-mb-lg text-center">
      Add Restaurant Details
    </h1>

    <form
      class="add-restaurant-form"
      @submit.prevent="addrestaurant"
    >
      <!-- Restaurant Name -->
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        v-model="restaurant.name"
        :disabled="loading"
        required
        class="q-pa-sm full-width q-mb-sm"
      />

      <!-- Restaurant Address -->
      <input
        type="text"
        name="address"
        placeholder="Enter Address"
        v-model="restaurant.address"
        :disabled="loading"
        required
        class="q-pa-sm full-width q-mb-sm"
      />

      <!-- Restaurant Contact -->
      <input
        type="number"
        name="contact"
        placeholder="Enter Contact"
        v-model="restaurant.contact"
        :disabled="loading"
        required
        class="q-pa-sm full-width q-mb-md"
      />

      <!-- Quasar styled button -->
      <q-btn
        :disable="loading"
        label="Add Restaurant"
        color="primary"
        unelevated
        glossy
        class="full-width"
        type="submit"
      />

      <!-- Loader -->
      <div v-if="loading" class="text-center q-mt-md">
        <q-circular-progress
          indeterminate
          size="50px"
          :thickness="0.22"
          rounded
          color="blue"
          track-color="grey-3"
          class="q-ma-md"
        />
      </div>
    </form>
  </div>
</template>

<script>
import HeaderPage from './Header.vue'
import { QBtn, QCircularProgress } from 'quasar'
import axios from 'axios'

export default {
  name: 'AddRestaurant',
  components: {
    HeaderPage,
    QBtn,
    QCircularProgress,
  },
  data() {
     return {
    slide: 1, // default active slide
    restaurant: {
      name: '',
      address: '',
      contact: ''
    },
    loading: false
  }
  },
  methods: {
    async addrestaurant() {
      this.loading = true
      try {
        const result = await axios.post(
          'http://localhost:3000/restaurants',
          this.restaurant
        )

        if (result.status === 201) {
          setTimeout(() => {
            this.loading = false
            this.$router.push({ name: 'HomePage' })
          }, 3000)
        } else {
          setTimeout(() => {
            this.loading = false
            alert('Failed to add restaurant')
          }, 5000)
        }
      } catch (error) {
        console.error(error)
        setTimeout(() => {
          this.loading = false
          alert('Error adding restaurant')
        }, 5000)
      }
    }
  },
  mounted() {
    let user = localStorage.getItem('user-info')
    if (!user) {
      this.$router.push({ name: 'SignUp' })
    }
  }
}
</script>

<style scoped>
.add-restaurant-form {
  max-width: 500px;
  margin: auto;
}

.add-restaurant-form input {
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}

.restaurant-banner {
  margin-top: 10px;
  height: 100px;
  border-radius: 8px;
  margin-bottom: 20px;
  
}

.image-styling{
  display: flex;
  justify-content: space-evenly;
  
}
</style>
