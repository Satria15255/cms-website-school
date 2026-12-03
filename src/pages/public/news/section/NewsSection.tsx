import { newsService } from "@/features/news/services/news.service";
import { useAsync } from "@/hooks/useAsync";
import LatestNewsCard from "@/features/news/components/LatestNewsCard";
import NewsCard from "@/features/news/components/NewsCard";
import {
	LatestNewsSkeleton,
	NewsGridSkeleton,
} from "@/components/skeletons/PublicSkeletons";
import LoadError from "@/components/common/LoadError";

const NewsSection = () => {
	const { data: news, loading, error } = useAsync(newsService.getAll);
	const latestNews = news?.[0];
	const otherNews = news?.slice(1) ?? [];

	return (
		<main className="min-h-screen px">
			{/*Latest News Posted*/}
			<section className="h-auto p-5 py-14 flex justify-center items-center bg-[#EBF1FF]">
				{loading ? (
					<LatestNewsSkeleton />
				) : latestNews ? (
					<LatestNewsCard news={latestNews} />
				) : null}
			</section>

			{/*News List*/}

			<section className="flex flex-col gap-4 p-4 lg:p-14">
				<div className="flex flex-col gap-2 pb-10">
					<h1 className="text-3xl lg:text-5xl font-serif text-[#021B3E]">
						Semua Arsip berita & Siaran Resmi
					</h1>
					<p className="text-sm lg:text-lg text-gray-500">
						Daftar warta berkala yang disajikan secara transparan
						dan berintegritas
					</p>
				</div>
				{loading ? (
					<NewsGridSkeleton
						count={6}
						className="grid grid-cols-1 md:grid-cols-3 gap-8"
					/>
				) : error ? (
					<LoadError message="Berita gagal dimuat. Muat ulang halaman." />
				) : (
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						{otherNews.map((item) => (
							<NewsCard key={item.id} data={item} />
						))}
					</div>
				)}
			</section>
		</main>
	);
};

export default NewsSection;
