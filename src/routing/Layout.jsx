import { Link , Outlet , NavLink} from "react-router-dom"
import Navbar from '../crudfiles/Navbar'
import { Toaster } from "react-hot-toast"

const Layout = () => {
  return (
    <>
    <Navbar/> 
    <Toaster/>
    <main className="layout">
        <section className="sidebar">
          <ul>
            <li>
              <NavLink to='/addinfo' style={({isActive})=>{
                return {
                     color : isActive ? "#f2f2f2" : "#393e46",
                     background : isActive ? "#f96d00": "#e49d67"
                } 
              }}>AddInfo</NavLink>
            </li>
            <li>
              <NavLink to='/videodata' style={({isActive})=>{
                return {
                     color : isActive ? "#f2f2f2" : "#393e46",
                     background : isActive ? "#f96d00": "#e49d67"
                } 
              }}>Videodata</NavLink>
            </li>
            <li>
              <NavLink to='/videos' style={({isActive})=>{
                return {
                     color : isActive ? "#f2f2f2" : "#393e46",
                     background : isActive ? "#f96d00": "#e49d67"
                } 
              }}>Videos</NavLink>
            </li>
             <li>
              <NavLink to='/allvideos' style={({isActive})=>{
                return {
                     color : isActive ? "#f2f2f2" : "#393e46",
                     background : isActive ? "#f96d00": "#e49d67"
                } 
              }}>AllVideos</NavLink>
            </li>
          </ul>
        </section>
        <div className="outlet">
        <Outlet/>
        </div>
    </main>
    </>
    
  )
}

export default Layout