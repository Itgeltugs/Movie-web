import { movies } from "@/data/moviedata";
import { Star } from "lucide-react";
export const Movies = () => {
  return (
    <div>
      <div>
        {movies.map((kino) => {
          return (
            <div className="border border-[#E5E5E5] rounded-[14px] max-w-[230]">
              <div
                className="w-[228] h-[340] rounded-[14px] bg-cover bg-center flex flex-col justify-between p-[12]"
                style={{ backgroundImage: `url(${kino.poster_path})` }}
              >
                <div className="bg-[#00000099] gap-[2.83px] border border-[#FFFFFF33] rounded-[10px] flex justify-center items-center max-w-[58.9] max-h-[20]">
                  <p className="text-[#FFFFFF] text-[10px] font-bold">HALL</p>
                  <p></p>
                </div>
                <div className="flex gap-[2] items-center bg-[#00000080] max-w-[46] rounded-[8px] justify-center p-[6]">
                  <div className="w-[12] h-[12]">
                    <Star color="yellow" size={12} fill="yellow" />
                  </div>
                  <p className="text-[12px] font-bold text-[#FFFFFF]">
                    {kino.vote_average}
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
          );
        })}
      </div>
    </div>
  );
};
