<template> 
    <h1>Sign Up</h1>
    <div class="registration-form">
    <input type="text" v-model = "name" placeholder="Username"/>
    <input type="text" v-model = "email" placeholder="Email"/>
    <input type="password" v-model = "password" placeholder="Password"/>
    <button v-on:click="signUp" class="registration-button">Sign Up</button>
    <p>
        <router-link to="/login">Login </router-link>
    </p>
    </div>
</template>


<script>
import axios from 'axios';
    export default {
        name: "SignUp",
        data()
        {
            return {
                name: '',
                email: '',
                password: ''
            }
        },
        methods: 
        {
            async signUp()
            {
                let result=await axios.post('http://localhost:3000/users',{
                    name: this.name,
                    email: this.email,
                    password: this.password
                });
                console.log(result);
                if(result.status===201)
                {
                    alert("Registration Successful");
                    localStorage.setItem('user-info',JSON.stringify(result.data));
                    this.$router.push('/');
                }
                else
                {
                    alert("Registration Failed");
                }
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
.registration-button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
.registration-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
}
</style>