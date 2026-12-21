import type { NewsItem } from "@/features/news/types";
import { LuArrowRight } from "react-icons/lu";

const LatestNews = ({ news }: { news: NewsItem }) => {
	return (
		<main className="w-full md:w-4/5 h-auto 2xl:h-140 flex flex-col md:flex-row rounded-3xl border border-gray-100 bg-white">
			<section className="w-full min-h-60 xl:w-1/2 2xl:w-4/7">
				<div className="h-full w-full bg-gray-100 rounded-l-3xl"></div>
			</section>
			<section className="w-full xl:w-1/2 2xl:w-3/7 p-4 xl:p-8 flex flex-col gap-4 justify-between">
				<div className="space-y-4 md:space-y-6 flex flex-col justify-around h-full">
					<div className="text-xs xl:text-sm 2xl:text-lg flex items-center gap-3">
						<p className="text-[#021B3E] ">{news.date}</p>
						<span className="w-2 h-2 bg-[#021B3E]  flex items-center justify-center rounded-full"></span>

						<p className="text-gray-700">{news.category}</p>
						<span className="w-2 h-2 bg-[#021B3E]  flex items-center justify-center rounded-full"></span>

						<span className="text-gray-700 ">Just Posted!</span>
					</div>
					<h1 className="text-2xl 2xl:text-5xl font-serif text-[#021B3E]">
						{news.title}
					</h1>
					<p className="text-sm 2xl:text-xl md:hidden xl:block text-gray-700">
						{news.description}
					</p>
					<div className="flex flex-col xl:flex-row w-full text-sm 2xl:text-lg ">
						<button className="w-full lg:w-1/2  py-3 rounded-xl  bg-[#021B3E] text-white flex items-center  justify-center gap-2 transition hover:bg-blue-900">
							Baca Selengkapnya
							<LuArrowRight />
						</button>
						<span className="w-full lg:w-1/2 text-gray-500 py-3  flex justify-center">
							Artikel Terverifikasi
						</span>
					</div>
				</div>
			</section>
		</main>
	);
};

export default LatestNews;
