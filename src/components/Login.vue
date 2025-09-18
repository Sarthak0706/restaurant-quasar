<template>
    <h1>Login</h1>
    <div class="Login-form">
    <input type="text" v-model = "email" placeholder="Email"/>
    <input type="password" v-model = "password" placeholder="Password"/>
    <button v-on:click="loginbutton" class="Login-button">Login</button>
    <p>
        <router-link to="/signup">Sign Up</router-link>
    </p>
    </div>
</template>


<script>
import axios from 'axios';
    export default {
        name: "LoginPage",
        data()
        {
            return {
                email: '',
                password: ''
            }
        },
        methods: 
        {
            async loginbutton()
            {
                let result=await axios.get(`http://localhost:3000/users?email=${this.email}&password=${this.password}`);
                if(result.status===200 && result.data.length>0)
                {
                    alert("Login Successful");
                    localStorage.setItem('user-info',JSON.stringify(result.data));
                    this.$router.push({name: 'HomePage'});
                }
                else
                {
                    alert("Login Failed");
                }
                console.warn(result);
            }
        },
        mounted() 
        {
            let user = localStorage.getItem('user-info');
            if (user){
                this.$router.push({ name: 'HomePage' });
            }
        }
    }
</script>

<style>
.Login-button , .add-button{
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
.Login-form,
.add-restaurant-form  {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
}
</style>