import { Star } from "lucide-react";
import { Armchair } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { CalendarRange } from "lucide-react";

export const FeaturedMovies = () => {
  return (
    <div className="max-w-[1280] max-h-[496]">
      <div>
        <p className="text-[#F5F5F4] text-[12px]">FEATURED SCREENING</p>
        <h1 className="text-[72px] font-bold">Resident Evil</h1>
        <div className="flex items-center gap-[12]">
          <Star color="yellow" size={12} fill="yellow" />
          <span className="text-[14px]">7.5</span>
          <span className="text-[#52525C]">|</span>
          <span className="text-[#D4D4D8] text-[14px]">
            Horror · Sci-Fi · Adventure
          </span>
        </div>
        <p className="text-[#D4D4D8] text-[14px] text-wrap">
          Medical courier Bryan unwittingly finds himself fighting for survival
          as one fateful, horrifying night collapses around him in chaos.
        </p>
        <div className="flex gap-[12]">
          <button className="bg-[#82181A] rounded-[10px] w-[174] h-[48] flex justify-center items-center gap-[6]">
            <Armchair color="white" size={16} />
            <p className="text-[14px] text-[#FFFFFF]">Get tickets</p>
            <ArrowRight color="white" size={16} />
          </button>
          <button className="text-[#FFFFFF] text-[14px] flex items-center justify-center gap-[6] border border-[#FFFFFF33] bg-[#FFFFFF0D] rounded-[10px] w-[136.1] h-[48]">
            <CalendarRange color="white" size={16} />
            Browse lineup
          </button>
        </div>
      </div>
    </div>
  );
};
