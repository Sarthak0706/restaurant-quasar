<template>
    <div class="nav-bar">
    <router-link to="/">Home</router-link>
    <router-link to="/add-restaurant" >Add Restaurant</router-link>
    <a href="#" v-on:click="logout">Logout</a>
    </div>
    
</template>

<script>
    export default {
        name: "HeaderPage",
        methods: {
            logout()
            {
                localStorage.clear();
                this.$router.push({ name: 'LoginPage' });
            }
        }
    }

</script>

<style>
.nav-bar {
  background-color: #333;
  overflow: hidden;
}
.nav-bar a {
  float: left;
  color: #f2f2f2;
  font-size: 17px;
  text-align: center;
  padding: 14px 16px;
  text-decoration: none;
  margin-right: 5px;
}
.nav-bar a:hover {
  background-color: #ddd;
  color: black;
}

</style>