import { movies } from "@/data/moviedata";
import { Movie } from "@/Types/MovieTypes";
import { Star } from "lucide-react";
export const Movies = ({ kinos }: { kinos: Movie[] }) => {
  return (
    <div>
      <div className="w-full flex flex-wrap gap-y-9 gap-x-5">
        {kinos.map((kino) => {
          return (
            <a key={kino.id} href="">
              <div className="border border-[#E5E5E5] rounded-[14px] max-w-57.5">
                <div className="w-57 h-85 rounded-[14px] overflow-hidden relative flex flex-col justify-between p-3">
                  <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src={`https://image.tmdb.org/t/p/w500${kino.poster_path}`}
                    alt={kino.title}
                  />

                  <div className="relative z-10">
                    <div className="bg-[#00000099] border border-[#FFFFFF33] rounded-[10px] px-2 py-1">
                      <p className="text-white text-[10px] font-bold">HALL</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex gap-1 items-center bg-[#00000080] w-fit rounded-[8px] p-[6px]">
                    <Star color="yellow" size={12} fill="yellow" />
                    <p className="text-[12px] font-bold text-white">
                      {Math.floor(kino.vote_average * 10) / 10}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[16px]">{kino.title}</p>
                  <p className="text-[12px] text-[#737373]">
                    Release Date: {kino.release_date}
                  </p>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};

// 6.123 -> 61.23 -> 61 -> 6.1
