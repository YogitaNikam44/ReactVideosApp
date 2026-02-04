import { useEffect, useState } from "react"
import axios from '../modifiedaxios' //Modified axios that contains baseURL
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Videodata = () => {  

     let [videoInfo , setVideoInfo] = useState([])
   
      function getData(){
        axios.get("/videos")  //modified axios 
        .then((response)=>{
            console.log(response.data);
            setVideoInfo(response.data)
        })
      }  

      let handleDelete = (id)=>{
           axios.delete(`/videos/${id}`)
           .then(()=>{
               getData()
           })
           toast.success("Data is successfully deleted!")
      }


  useEffect(()=>{
      getData()
  },[])

  return (
     <section className="vdataBlock">
      
           <h1>VideoInfo</h1> 
           <table>
             <thead>
              <tr>
               <th>Title</th>
               <th>Author</th>
               <th>Subscriber</th>
               <th>Update</th>
               <th>Delete</th> 

              </tr>
             </thead> 

             <tbody>
              {
                videoInfo.map((value)=>{
                    return (
                      <tr key={value.id}>
                           <td>{value.title}</td>
                           <td>{value.author}</td>
                           <td>{value.subscriber}</td>
                           <td><Link to={`/editinfo/${value.id}`}><MdEdit /></Link></td>
                           <td><span onClick={()=>handleDelete(value.id)}><MdDelete /></span></td>
                      </tr>
                    )
                })
              }
             </tbody>
           </table>
        
     </section>
  )
}

export default Videodata