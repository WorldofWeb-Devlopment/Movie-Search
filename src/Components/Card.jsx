import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./Card.css";

const API_URL = "http://www.omdbapi.com/?apikey=375e275";

function Card() {
  const [input, setInput] = useState("");
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  function searchmovie(e) {
    setInput(e.target.value);
  }
  async function handlesearch(input) {
    console.log(input);
    const response = await fetch(`${API_URL}&s=${input}`);
    const data = await response.json();
    console.log(data);
    setMovies(data.Search)
  }
  useEffect(() => {
    handlesearch("movie");
  }, []);

  return (
    <div className="container">
      <div className="input-field">
        <FaSearch className="icon-set" onClick={() => handlesearch(input || "movie")}  />
        <input
          type="text"
          placeholder="Enter Your Movie"
          value={input}
          onChange={searchmovie}
        />
      </div>
        <div className="card">
          <div className="card-list">
     {movies.map(({Title,Year,Poster,imdbID})=>(
        <ul key={imdbID}>
           <img src={Poster} alt={Title} width="200" />
          <li>{Title}</li>
          <li>{Year}</li>
        </ul>
      ))}
          </div>
        </div>
    </div>
  );
}
export default Card;
