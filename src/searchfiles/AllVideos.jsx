import { useState , useEffect} from "react"
import Search from "./Search"
import axios from '../modifiedaxios'
import DisplayVideodata from './DisplayVideodata'

const AllVideos = () => {
    let [state , setState] = useState([])
    let [searchTerm , setSearchTerm] = useState("")  

    let handleSearch = (term)=>{ //term => the term that user is searching for 
          setSearchTerm(term)
    }  

    let fetchuser = async ()=>{   
      let response =await axios.get("/videos")
      console.log(response.data); 
      setState(response.data)
    }
    useEffect(()=>{
        fetchuser()
    },[]) 

    let filteredData = state.filter((value)=>{
        if(searchTerm === ""){
          return value
 } else if(value.title.toLowerCase().includes(searchTerm.toLowerCase())){
            return value 
        }
    }).map((videos)=> <DisplayVideodata  videos={videos} key={videos.id}/>) 


  return (
    <>
    <Search handleSearch={handleSearch}/> 
    <div className="allvideobox">
    {
       state == [] ? "Loading..." : filteredData
    } 
    </div>   
    </>
  )
}

export default AllVideos


