import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
const Register = () => { 

   let [registeredUsers , setRegisteredUsers] = useState({
     email : "",
     password : "",
     image : ""
   })

   let {email , password , image} = registeredUsers 

   let navigate = useNavigate()

   let handleChange = (e)=>{
    let {name , value} = e.target 
    setRegisteredUsers({...registeredUsers , [name]:value})
   }  

   let handleSubmit = (e)=>{
    e.preventDefault()
    let payload = registeredUsers
    axios.post("http://localhost:8000/registeredusers", payload)
     navigate("/login")
      toast.success("Registered Successfully!!")
   }

  return (
    <main className="content">
      <h1>Register</h1>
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

        <div className="form-group">
          <label>Profpic</label>
          <input
            type="text"
            placeholder="Enter image url"
            name='image'
             value={image}
             onChange={handleChange}

          />
        </div>

        <button>Register</button>
      </form>
    </main>
  )
}

export default Register