import { useEffect, useState } from "react";
import Card from "./Components/Card";


// const API_URL = "http://www.omdbapi.com/?apikey=375e275"

// function App(){
//   const [movies,setMovies] = useState([])
  
// const searchMovies = async(title) =>{
//   const response = await fetch (`${API_URL}&s=${title}`);
//   const data =  await response.json();
//   setMovies(data.Search) 
//   console.log(data)
// }
//   useEffect(()=>{
//     searchMovies("Spiderman")
//   },[])
//   return(
//       <>
//       {movies.map(({Title,Year,Poster,imdbID})=>(
//         <ul key={imdbID}>
//            <img src={Poster} alt={Title} width="100" />
//           <li>{Title}</li>
//           <li>{Year}</li>
//         </ul>
//       ))}
//       </>
//   )
// }

function App(){
  return(
<Card/>
  )
}

export default App;