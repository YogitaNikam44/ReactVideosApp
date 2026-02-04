import axios from 'axios'
import React, { useState } from 'react'
import {v4 as uuidv4} from 'uuid'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const Login = () => { 

    let [loginData , setLoginData] = useState({
      email : "",
      password : "",
      token : uuidv4() 
    })

    let {email , password , token} = loginData 

    let navigate = useNavigate()

    let handleChange = (e)=>{
      let {name , value} = e.target 
      setLoginData({...loginData, [name]:value})
    } 

    let handleSubmit =async (e)=>{
      e.preventDefault()
     
      let response = await axios.get("http://localhost:8000/registeredusers")
      console.log(response);
      let {data} = response 

      let filteredData = data.filter((user)=>{
          return (
            user.email === loginData.email  && user.password === loginData.password
          ) 
      })    //Data gets filtered out if correct credentails given i.e it matches with data in server .

           if(filteredData.length > 0){  //user has successfully logged in
               navigate("/videodata")
               localStorage.setItem("TOKEN", token) 
               toast.success("Logged in successfully!")
           } else {
                navigate("/register")
                toast.error("Something went wrong..")
           }
    }

  return (
    <main className="content">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
             name='email'
             value={email}
             onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            name='password'
             value={password}
             onChange={handleChange}

          />
        </div>

        <button>Login</button>
      </form>
    </main>
  )
}

export default Login