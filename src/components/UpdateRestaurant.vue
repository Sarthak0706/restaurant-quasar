<template>
  <HeaderPage />
  <h4>Welcome To Update Restaurant Page</h4>
    <q-form
    class="q-gutter-md q-pa-md"
    @submit.prevent="updaterestaurant"
    >
    <!-- Restaurant Name -->
    <q-input
      v-model="restaurant.name"
      label="Enter Name"
      outlined
      dense
      required
    />

    <!-- Restaurant Address -->
    <q-input
      v-model="restaurant.address"
      label="Enter Address"
      outlined
      dense
      required
    />

    <!-- Restaurant Contact -->
    <q-input
      v-model="restaurant.contact"
      label="Enter Contact"
      type="text"
      outlined
      dense
      rounded
      maxlength="10"
      counter
      mask="##########"
      hint="10 digit number"
      class="my-input"
    />

    <!-- Submit Button -->
    <q-btn
      :loading="loading"
      color="black"
      rounded
      type="submit"
      class="width-25"
    >
      <template v-slot:default>
        Update Restaurant
      </template>
      <template v-slot:loading>
        <q-spinner-bars color="white" size="1.5em" />
      </template>
    </q-btn>
  </q-form>
</template>

<script>
import HeaderPage from './Header.vue'
import axios from 'axios'

export default {
  name: "UpdateRestaurant",
  components: { HeaderPage },
  data() {
    return {
      restaurant: {
        name: '',
        address: '',
        contact: ''
      },
      loading: false
    }
  },
  methods: {
    async updaterestaurant() {
      try {
        this.loading = true

        const restaurantId = this.$route.params.id
        const result = await axios.put(`http://localhost:3000/restaurants/${restaurantId}`, {
          name: this.restaurant.name,
          address: this.restaurant.address,
          contact: this.restaurant.contact
        })

        if (result.status === 200) {
          setTimeout(() => {
            this.loading = false
            this.$router.push({ name: 'HomePage' })
          }, 800)
        }
      } catch (error) {
        console.error(error)
        this.loading = false
      }
    }
  },
  async mounted() {
    let user = localStorage.getItem('user-info')
    if (!user) {
      this.$router.push({ name: 'SignUp' })
    }
    const restaurantId = this.$route.params.id
    const response = await axios.get(`http://localhost:3000/restaurants/${restaurantId}`)
    this.restaurant = response.data
    console.warn(response.data)
  }
}
</script>

<style>
.my-input {
  width: 250px; 
}
</style>
