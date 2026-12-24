import { Movie } from "@/Types/MovieTypes";
import { Genres } from "@/Types/MovieGenres";
import { Star } from "lucide-react";
import { Clock2 } from "lucide-react";
import Link from "next/link";
export const Movies = ({
  kinos,
  genres,
}: {
  kinos: Movie[];
  genres: Genres[];
}) => {
  return (
    <div>
      <div className="w-full max-w-7xl mx-auto flex flex-wrap gap-x-5 gap-y-9 justify-items-center px-4">
        {kinos.map((kino) => {
          return (
            <Link key={kino.id} href="" className="w-full max-w-[18%]">
              <div className="border border-[#E5E5E5] rounded-[14px] w-full overflow-hidden">
                <div>
                  <div className="w-full aspect-2/3 rounded-[14px] overflow-hidden relative flex flex-col justify-between p-3">
                    <img
                      className="absolute inset-0 w-full h-full object-cover"
                      src={`https://image.tmdb.org/t/p/original${kino.poster_path}`}
                      alt={kino.title}
                    />

                    <div className="relative z-10">
                      <div className="bg-[#00000099] border border-[#FFFFFF33] w-fit rounded-[10px] px-2 py-1">
                        <p className="text-white text-[10px] font-bold">HALL</p>
                      </div>
                    </div>

                    <div className="relative z-10 flex gap-1 items-center bg-[#00000080] w-fit rounded-[8px] p-[6]">
                      <Star color="yellow" size={12} fill="yellow" />
                      <p className="text-[12px] font-bold text-white">
                        {kino.vote_average.toFixed(1)}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col w-full p-3">
                    <p className="text-[16px] line-clamp-2 min-h-12">
                      {kino.title}
                    </p>
                    <div className="flex gap-1 flex-wrap h-10 overflow-hidden text-[12px] text-[#737373]">
                      {kino.genre_ids.map((genreId, index) => {
                        const genre = genres.find(
                          (item) => item.id === genreId,
                        );

                        if (!genre) return null;

                        return (
                          <span key={genre.id} className="text-xs">
                            {index !== 0 && " • "}
                            {genre.name}
                          </span>
                        );
                      })}
                    </div>
                    <p className="text-[12px] text-[#737373]">
                      Release Date: {kino.release_date}
                    </p>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-[11px] mt-auto flex gap-[6] items-center">
                    <Clock2 size={14} className="dark:text-white" />
                    daily - 10:00
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

// 6.123 -> 61.23 -> 61 -> 6.1
