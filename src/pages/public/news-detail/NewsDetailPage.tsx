import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { newsService } from "@/features/news/services/news.service";
import { useAsync } from "@/hooks/useAsync";
import { SlideUp } from "@/components/motion/Reveal";
import Skeleton from "@/components/ui/Skeleton";
import { NewsDetailSkeleton } from "@/components/skeletons/PublicSkeletons";
import Header from "./section/Header";
import Content from "./section/Content";
import RelatedNews from "./section/RelatedNews";
import Participant from "./section/Participant";
import { HumasContactLabel, HumasContactSection } from "./section/HumasContact";

const NewsDetailPage = () => {
	const { slug = "" } = useParams<{ slug: string }>();
	const fetchNews = useCallback(() => newsService.getBySlug(slug), [slug]);
	const { data: news, loading, error } = useAsync(fetchNews);

	if (!loading && (error || !news)) {
		return (
			<main className="mx-auto max-w-3xl px-4 py-20 text-center">
				<h1 className="text-3xl font-bold">Berita Tidak Ditemukan</h1>

				<p className="mt-4 text-gray-600">
					Berita yang kamu cari tidak tersedia atau mungkin sudah
					dipindahkan.
				</p>

				<Link
					to="/news"
					className="mt-6 inline-block rounded-lg bg-blue-900
                     px-5 py-3 text-white transition
                     hover:bg-blue-800"
				>
					Kembali ke Berita
				</Link>
			</main>
		);
	}

	return (
		<main className="lg:pt-16 mt-16 flex flex-col gap-5 px-4 lg:px-14">
			<section className="flex flex-col lg:flex-row gap-5 justify-center items-start">
				<SlideUp className="w-full lg:w-4/7">
					{news ? (
						<>
							<Header news={news} />
							<Content news={news} />
						</>
					) : (
						<NewsDetailSkeleton />
					)}
				</SlideUp>
				{/* sticky dipasang di elemen animasinya sendiri, bukan di pembungkus */}
				<SlideUp
					delay={0.1}
					className="w-full lg:w-2/7 sticky top-24 flex flex-col gap-5"
				>
					<div className="w-full hidden lg:flex justify-end">
						<Link
							to="/news"
							className="inline-flex items-center gap-2 font-medium
                     text-blue-900 transition hover:text-amber-600"
						>
							<span aria-hidden="true">←</span>
							Kembali ke Semua Berita
						</Link>
					</div>
					<div className="hidden lg:flex">
						{news ? (
							<Participant data={news} />
						) : (
							<Skeleton className="h-40 w-full rounded-xl" />
						)}
					</div>
					<HumasContactLabel />
				</SlideUp>
			</section>
			<SlideUp>
				<RelatedNews />
			</SlideUp>
			<SlideUp>
				<HumasContactSection />
			</SlideUp>
		</main>
	);
};

export default NewsDetailPage;
