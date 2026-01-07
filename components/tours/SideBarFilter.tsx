import { useState } from "react";
import { Search, Star, FilterList } from "@mui/icons-material";
import { Checkbox, Slider } from "@mui/material";

interface FilterParams {
  keyword: string;
  priceRange: number[];
  duration: string | null;
  ratings: number[];
  destinations: string[];
}

interface SidebarFilterProps {
  onApply: (filters: FilterParams) => void; 
}

export default function SidebarFilter({ onApply }: SidebarFilterProps) {
  const [keyword, setKeyword] = useState("");
  const [priceRange, setPriceRange] = useState<number[]>([1000, 5000]);
  const [duration, setDuration] = useState<string | null>(null);
  const [ratings, setRatings] = useState<number[]>([]);
  const [destinations, setDestinations] = useState<string[]>([]);

  const durationOptions = ["< 3 Ngày", "3-7 Ngày", "7+ Ngày"];
  const destinationList = [
    { name: "Tà Cú", count: 12 },
    { name: "Bình Thuận", count: 8 },
    { name: "Phan Thiết", count: 15 },
    { name: "Mũi Né", count: 6 },
  ];

  const handleRatingChange = (star: number) => {
    setRatings((prev) =>
      prev.includes(star) ? prev.filter((r) => r !== star) : [...prev, star]
    );
  };

  const handleDestinationChange = (name: string) => {
    setDestinations((prev) =>
      prev.includes(name) ? prev.filter((d) => d !== name) : [...prev, name]
    );
  };

  const handleReset = () => {
    setKeyword("");
    setPriceRange([1000, 5000]);
    setDuration(null);
    setRatings([]);
    setDestinations([]);
  };

  const handleSubmit = () => {
    const filterData: FilterParams = {
      keyword,
      priceRange,
      duration,
      ratings,
      destinations,
    };
    onApply(filterData); 
  };

  return (
    <div className="w-full lg:w-[280px] flex-shrink-0 space-y-8 p-1">
      <div className="space-y-3">
        <h3 className="font-bold text-lg text-slate-900">Tìm kiếm Tour</h3>
        <div className="relative">
          <Search
            className="absolute left-3 top-3 text-slate-400"
            fontSize="small"
          />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Bạn muốn đi đâu?"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Header Bộ lọc */}
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-lg text-slate-900">Bộ Lọc</h3>
        <button
          onClick={handleReset}
          className="text-xs font-bold text-blue-500 hover:text-blue-600 uppercase"
        >
          Đặt lại
        </button>
      </div>

      {/* Khoảng giá */}
      <div className="space-y-4">
        <h4 className="font-bold text-sm text-slate-900">
          Khoảng Giá (x1000đ)
        </h4>
        <div className="px-2">
          <Slider
            value={priceRange}
            onChange={(_, newValue) => setPriceRange(newValue as number[])}
            valueLabelDisplay="auto"
            min={0}
            max={10000}
            sx={{
              color: "#0ea5e9",
              "& .MuiSlider-thumb": {
                backgroundColor: "#fff",
                border: "2px solid #0ea5e9",
              },
            }}
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-center">
            <span className="text-[10px] text-slate-400 block uppercase">
              Thấp nhất
            </span>
            <span className="text-sm font-bold text-slate-900">
              {priceRange[0]}k
            </span>
          </div>
          <span className="text-slate-300">-</span>
          <div className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-center">
            <span className="text-[10px] text-slate-400 block uppercase">
              Cao nhất
            </span>
            <span className="text-sm font-bold text-slate-900">
              {priceRange[1]}k
            </span>
          </div>
        </div>
      </div>

      {/* Thời gian */}
      <div className="space-y-3">
        <h4 className="font-bold text-sm text-slate-900">Thời Gian</h4>
        <div className="flex flex-wrap gap-2">
          {durationOptions.map((item) => (
            <button
              key={item}
              onClick={() => setDuration(item === duration ? null : item)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                duration === item
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Đánh giá */}
      <div className="space-y-2">
        <h4 className="font-bold text-sm text-slate-900">Đánh Giá</h4>
        {[5, 4, 3].map((star) => (
          <label
            key={star}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <Checkbox
              size="small"
              checked={ratings.includes(star)}
              onChange={() => handleRatingChange(star)}
              sx={{
                color: "#cbd5e1",
                "&.Mui-checked": { color: "#0ea5e9" },
              }}
            />
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  fontSize="small"
                  className={i < star ? "" : "text-slate-200"}
                />
              ))}
            </div>
            <span className="text-sm text-slate-600 group-hover:text-slate-900">
              {star === 5 ? "5 Sao" : `${star}+ Sao`}
            </span>
          </label>
        ))}
      </div>

      {/* Điểm đến */}
      <div className="space-y-2">
        <h4 className="font-bold text-sm text-slate-900">Điểm Đến</h4>
        {destinationList.map((dest) => (
          <label
            key={dest.name}
            className="flex items-center justify-between cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <Checkbox
                size="small"
                checked={destinations.includes(dest.name)}
                onChange={() => handleDestinationChange(dest.name)}
                sx={{
                  color: "#cbd5e1",
                  "&.Mui-checked": { color: "#0ea5e9" },
                }}
              />
              <span className="text-sm text-slate-600 group-hover:text-slate-900">
                {dest.name}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-300 bg-slate-100 px-2 py-1 rounded-md">
              {dest.count}
            </span>
          </label>
        ))}
      </div>

      {/* --- Nút Submit --- */}
      <div className="pt-4 border-t border-slate-100 sticky bottom-0 bg-white pb-2">
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <FilterList fontSize="small" />
          Áp dụng bộ lọc
        </button>
      </div>
    </div>
  );
}
