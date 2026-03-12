import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Movies = () => {
  const { id } = useParams();
  const [text, setText] = useState("");
  const [val, setVal] = useState("popular");

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const filteredMovies = movies.filter((movie) =>
      movie.original_title.toLowerCase().includes(text.toLowerCase()),
    );
    setMovies(filteredMovies);
  }, [text]);

  useEffect(() => {
    setVal(id);
  }, [id]);
  async function getMovies() {
    let data = await fetch(
      `https://api.themoviedb.org/3/movie/${val}?api_key=30a8b0231cf997e6db1de034a4c154b8`,
    );
    let res = await data.json();
    setMovies(res.results);
  }

  useEffect(() => {
    if ((!text && movies) || !movies) {
      getMovies();
    }
  }, [val, text]);

  return (
    <div>
      <input type="text" onChange={(e) => setText(e.target.value)} />
      {movies.length > 0 ? (
        movies.map((movie) => {
          return (
            <div>
              {movie.original_title}
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
              />
            </div>
          );
        })
      ) : (
        <p>loading...</p>
      )}
    </div>
  );
};

export default Movies;
