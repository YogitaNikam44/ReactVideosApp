import { createBrowserRouter } from "react-router-dom";
import AddInfo from '../crudfiles/AddInfo'
import EditInfo from '../crudfiles/EditInfo'
import Videodata from '../crudfiles/Videodata'
import Notfound from '../crudfiles/Notfound'
import Layout from './Layout'
import Videos from '../videofiles/Videos' 
import AllVideos from "../searchfiles/AllVideos";
import Login from '../authentication/Login'
import Register from '../authentication/Register'
import PrivateRoute from "../authentication/PrivateRoute";

export let crudpath = createBrowserRouter([
    {
       path : "/",
       element : <Layout/> ,
       children : [
            {
                path : "/addinfo",
                element : <PrivateRoute><AddInfo/></PrivateRoute>
            },
            {
                path : "/editinfo/:id", 
                element : <EditInfo/> 
            },
            {
                path : "/videodata",
                element : <PrivateRoute><Videodata/></PrivateRoute>
            },
            {
                path : "/videos",
                element : <PrivateRoute> <Videos/></PrivateRoute>
            },
            {
                path : "/allvideos",
                element : <PrivateRoute><AllVideos/></PrivateRoute>
            },
            {
                path : "/register",
                element : <Register/>
            },
            {
                path : "/login",
                element : <Login/>
            },
            {
                path : "*",
                element : <Notfound/>
            }
       ]
    }
])



