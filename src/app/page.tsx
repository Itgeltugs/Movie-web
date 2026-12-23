"use client";
import { Header } from "./Big-Components.tsx/header";
import { Movies } from "./Big-Components.tsx/movies";
import { FeaturedMovies } from "./Big-Components.tsx/featuredmovie";
import { useEffect, useState } from "react";

export default function Home() {
  const [kinos, setKinos] = useState([]);
  useEffect(() => {
    const getMovies = async () => {
      const options = {
        method: "GET",
        headers: {
          accept: "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3ZDgyMDExMmM0MDFjMTQzZGI1MTNhMWM2NjQzM2EyYyIsIm5iZiI6MTc5Nzk5MTg5Mi4zOTEsInN1YiI6IjZiMmIyZGQ0NDBhNzg0NTAzY2I5M2Q5OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ._0X1--G7tPBT3AgwaZ-lAj4WoH-5cjiWKkJVdEBdLcw",
        },
      };

      const movieData = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        options,
      ).then((res) => res.json());
      setKinos(movieData.results);
    };
    getMovies();
  }, []);

  return (
    <div>
      <Header />
      <FeaturedMovies />
      <Movies kinos={kinos} />
    </div>
  );
}
