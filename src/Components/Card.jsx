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
  async function handlesearch(title) {
    console.log(input);
    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json();
    console.log(data);
    setMovies(data.Search)
    console.log(title);

  }
  useEffect(() => {
    handlesearch(title);
  }, []);

  return (
    <div className="container">
      <div className="input-field">
        <FaSearch className="icon-set" onClick={handlesearch} />
        <input
          type="text"
          placeholder="Enter Your Movie"
          value={input}
          onChange={searchmovie}
        />
        <div className="card">
          <div className="card-list"></div>
        </div>
      </div>
    </div>
  );
}
export default Card;
