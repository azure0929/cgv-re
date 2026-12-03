import { movieData } from "@/data/MovieData";

export const chartData = movieData.filter((movie) => movie.inChart);
