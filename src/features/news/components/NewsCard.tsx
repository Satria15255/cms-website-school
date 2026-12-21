import { HiOutlineArrowSmallRight } from "react-icons/hi2";
import { createSlug } from "@/utils/createSlug";
import { Link } from "react-router-dom";
import type { NewsItem } from "@/features/news/types";

const NewsCard = ({ data }: { data: NewsItem }) => {
	return (
		<main className="w-full h-110 md:h-80 lg:min-h-140 xl:min-h-145 2xl:min-h-150 bg-white rounded-lg  flex flex-col  border border-gray-200 shadow-lg">
			<div className="relative">
				<div className="w-full  h-50  md:h-40 lg:h-70 bg-gray-200 rounded-t-xl">
					<img
						src="/news1.jfif"
						alt=""
						className="w-full h-full object-cover object-center rounded-t-xl"
					/>
				</div>
				<div className="absolute  rounded-lg  inset-0 top-2  left-2">
					<p className="bg-[#021B3E] max-w-30 md:max-w-50 text-xs xl:text-sm text-white py-2 rounded-xl text-center ">
						{data.category}
					</p>
				</div>
			</div>
			<div className="flex flex-col h-auto justify-around gap-2 2xl:gap-2 p-3 lg:p-6">
				<div>
					<p className="text-xs lg:text-sm text-gray-500">
						{data.date}
					</p>
				</div>
				<div className="flex flex-col gap-2">
					<h1 className="text-xl min-h-15 xl:min-h-25 flex items-center md:text-sm lg:text-xl 2xl:text-2xl">
						{data.title}
					</h1>
					<p className="text-xs md:hidden min-h-15 xl:min-h-20 2xl:min-h-25 lg:block lg:text-sm 2xl:text-lg text-gray-500">
						{" "}
						{data.description}
					</p>
				</div>
				<Link
					to={`/news/${createSlug(data.title)}`}
					className="text-[#021B3E] text-xs lg:text-lg flex w-2/3 items-center gap-1 font-semibold transition hover:text-amber-600"
				>
					Baca Selengkapnya <HiOutlineArrowSmallRight />
				</Link>
			</div>
		</main>
	);
};

export default NewsCard;
