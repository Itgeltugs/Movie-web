import { Header } from "./Big-Components.tsx/header";
import { Movies } from "./Big-Components.tsx/movies";
import { FeaturedMovies } from "./Big-Components.tsx/featuredmovie";

export default function Home() {
  return (
    <div>
      <Header />
      <FeaturedMovies />
      <Movies />
    </div>
  );
}
