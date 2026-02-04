import style from './search.module.css'
import { IoIosSearch } from "react-icons/io";

const Search = ({handleSearch}) => {
        
  return (
    <div className={style.searchbox}>
      <input type="text" placeholder='Search with title' 
      onInput={(e)=>handleSearch(e.target.value)}/>
      <IoIosSearch className={style.searchicon}/>
    </div>
  )
}

export default Search