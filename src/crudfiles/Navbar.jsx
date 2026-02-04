
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Navbar = () => { 

    let navigate = useNavigate() 

    let token = localStorage.getItem("TOKEN")

    let handleLogout = ()=>{
       localStorage.removeItem("TOKEN")
       navigate("/login")
    }

  return (
    <nav>   
     <div className='nav1'>
      <span>Users</span>
      <span>App</span>
      </div>

       {
        token ? <div className='regilogin'>
            <button onClick={handleLogout}>Logout</button>
        </div> : <div className='regilogin'>
          <Link to='/login'>Login</Link>
          <Link to='/register'>Register</Link>
        </div>
       }

    </nav>
    
  )
}

export default Navbar