import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./Card.css";

const API_URL = "a570ca5ed8e8441b198a8d8b3dd95ee2";

function Card() {
  const [input, setInput] = useState("");
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  function searchmovie(e) {
    setInput(e.target.value);
  }
  async function handlesearch(input) {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_URL}&query=${input}`,
    );
    const data = await response.json();
    console.log(data);
    setMovies(data.results);
  }
  async function popular() {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_URL}`,
    );
    const data = await res.json();
    console.log(data);
    setMovies(data.results);
  }

    useEffect(() => {
      popular();
    }, []);
 

  return (
    <div className="container">
      <div className="input-field">
        <FaSearch className="icon-set" onClick={() => handlesearch(input)} />
        <input
          type="text"
          placeholder="Enter Your Movie"
          value={input}
          onChange={searchmovie}
        />
      </div>
        <div className="card-list">
          {movies &&
            movies.map(({ title, release_date, poster_path, id }) => (
              <ul key={id}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${poster_path}`}
                  alt={title}
                  width="200"
                />
                <li>{title}</li>
                <li>{release_date}</li>
              </ul>
            ))}
      </div>
    </div>
  );
}
export default Card;
