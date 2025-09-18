<template>
  <div class="q-pa-md">

    <HeaderPage />
    <h4 class="text-h6 q-mb-md">Welcome To Home Page</h4>

    <div v-if="restaurants.length > 0" class="restaurant-list q-gutter-md row wrap">
      <q-card 
        v-for="restaurant in restaurants" 
        :key="restaurant.id" 
        class="my-card col-12 col-sm-6 col-md-4"
        flat
        bordered
      >
        <!-- Image Section -->
        <q-img
          src=""
          ratio="16/9"
          class="rounded-borders"
        />

        <!-- Restaurant Info -->
        <q-card-section>
          <div class="text-h6">{{ restaurant.name }}</div>
          <div class="text-subtitle2 q-mt-xs">{{ restaurant.address }}</div>
          <div class="text-caption text-grey">{{ restaurant.contact }}</div>
        </q-card-section>

        <q-separator />

        <!-- Action Buttons -->
        <q-card-actions align="between">
          <q-btn
            round
            color="purple"
            fab
            label="Update"
            :to="`/update-restaurant/${restaurant.id}`"
          />
          <q-btn
            flat
            color="negative"
            label="Delete"
            @click="deleterestaurant(restaurant.id)"
          />
          <q-btn
            flat
            color="secondary"
            label="Reserve"
          />
        </q-card-actions>
      </q-card>
    </div>

    <div v-else>
      <p>No restaurants available. Please add one!</p>
    </div>

  </div>
</template>

<script>
import HeaderPage from './Header.vue';
import { QBtn, QCard, QCardSection, QCardActions, QImg, QSeparator } from 'quasar';
import axios from 'axios';

export default {
  name: "HomePage",
  components: {
    HeaderPage,
    QBtn,
    QCard,
    QCardSection,
    QCardActions,
    QImg,
    QSeparator
  },
  data() {
    return {
      restaurants: []
    }
  },
  methods: {
    async fetchRestaurants() {
      const response = await axios.get("http://localhost:3000/restaurants");
      this.restaurants = response.data;
    },
    async deleterestaurant(id) {
      let result = await axios.delete(`http://localhost:3000/restaurants/${id}`);
      console.warn(result);
      if (result.status === 200) {
        this.fetchRestaurants();
      }
    }
  },
  async mounted() {
    let user = localStorage.getItem('user-info');
    if (!user) {
      this.$router.push({ name: 'SignUp' });
      return;
    }
    await this.fetchRestaurants();
  }
}
</script>

<style scoped>
.my-card {
  width: 100%;
  max-width: 350px;
  margin-bottom: 15px;
}
.restaurant-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}
</style>
