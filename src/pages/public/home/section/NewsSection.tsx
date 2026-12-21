import { newsService } from "@/features/news/services/news.service";
import { useAsync } from "@/hooks/useAsync";
import { NewsGridSkeleton } from "@/components/skeletons/PublicSkeletons";
import LoadError from "@/components/common/LoadError";
import { HiOutlineArrowSmallRight } from "react-icons/hi2";
import NewsCard from "@/features/news/components/NewsCard";
import { useNavigate } from "react-router-dom";

const NewsSection = () => {
	const navigate = useNavigate();
	const { data: news, loading, error } = useAsync(newsService.getAll);

	return (
		<main className="flex justify-center">
			<div className="h-auto   flex p-5 flex-col justify-center items-center space-y-8 w-full 2xl:max-w-7/8 bg-white">
				<header className="flex flex-col items-start space-y-3 w-full 2xl:py-8">
					<p className="text-sm font-semibold text-[#B8890B] ">
						WARTA SEKOLAH
					</p>
					<h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-serif text-[#021B3E]">
						Kabar & Aktivitas Sekolah
					</h1>
					<div className="flex w-full justify-between">
						<p className="text-sm 2xl:text-lg  text-gray-700">
							Informasi resmi, agenda kegiatan, prestasi siswa,
							dan pengumuman terpadu
						</p>
						<button
							onClick={() => navigate("/news")}
							className="hidden  text-lg md:text-sm text-[#021B3E] md:flex items-center gap-1 font-semibold"
						>
							Lihat Semua Berita <HiOutlineArrowSmallRight />
						</button>
					</div>
				</header>
				{loading ? (
					<NewsGridSkeleton />
				) : error || !news ? (
					<LoadError message="Berita gagal dimuat." />
				) : (
					<section className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full place-items-center ">
						{news.slice(0, 3).map((n) => (
							<NewsCard key={n.id} data={n} />
						))}
					</section>
				)}
				<button
					onClick={() => navigate("/news")}
					className="text-sm lg:text-lg md:hidden text-[#021B3E] flex items-center gap-1 font-semibold"
				>
					Lihat Semua Berita <HiOutlineArrowSmallRight />
				</button>
			</div>
		</main>
	);
};

export default NewsSection;
