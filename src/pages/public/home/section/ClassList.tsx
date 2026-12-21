import { classService } from "@/features/classes/services/class.service";
import { useAsync } from "@/hooks/useAsync";
import { ClassLevelsSkeleton } from "@/components/skeletons/PublicSkeletons";
import LoadError from "@/components/common/LoadError";
import { HiOutlineUser } from "react-icons/hi";
import { HiOutlineArrowSmallRight } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

const ClassList = () => {
	const navigate = useNavigate();
	const {
		data: levels,
		loading,
		error,
	} = useAsync(classService.getPublicLevels);

	return (
		<main className="h-auto p-5 2xl:py-12 flex flex-col justify-center lg:items-center space-y-8 w-full bg-[#EBF1FF]">
			<header className="flex flex-col lg:items-center space-y-3">
				<p className="text-sm font-semibold text-[#B8890B] ">
					JENJANG PEMBINAAN
				</p>
				<h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-serif text-[#021B3E]">
					Daftar Kelas & Pembinaan
				</h1>
				<p className="text-sm 2xl:text-lg max-w-lg lg:text-center text-gray-700">
					Struktur kelas jenjang VII, VIII, dan IX didampingi wali
					kelas berdedikasi guna memastikan monitoring belajar
					optimal.
				</p>
			</header>
			{loading ? (
				<ClassLevelsSkeleton />
			) : error || !levels ? (
				<LoadError message="Daftar kelas gagal dimuat." />
			) : (
				<section className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-full place-items-center lg:px-12 2xl:px-1 2xl:max-w-7/8">
					{levels.map((c) => (
						<div
							key={c.id}
							className="w-full h-70 2xl:h-90 bg-white rounded-xl p-3 lg:p-6 flex flex-col justify-between"
						>
							<div className="flex justify-between">
								<p className="font-semibold text-sm text-[#B8890B]">
									TINGKAT {c.tingkat}
								</p>
							</div>
							<div className="flex flex-col space-y-2">
								<p className="text-[#021B3E] text-2xl font-serif">
									Tingkat Kelas {c.symbol}
								</p>
								<p className="text-sm xl:text-md 2xl:text-lg text-gray-500 max-w-md">
									{c.description}
								</p>
							</div>
							<div className="flex items-center gap-2 bg-[#EBF1FF] p-2 rounded-xl">
								<span className="text-[#B8890B] text-lg p-3">
									<HiOutlineUser />
								</span>
								<div>
									<p className="text-sm text-gray-500">
										Koordinator Wali Kelas
									</p>
									<p className="text-sm text-[#021B3E] font-semibold">
										{c.koord}
									</p>
								</div>
							</div>
						</div>
					))}
				</section>
			)}
			<div className="flex gap-4 w-full justify-center">
				<button
					onClick={() => navigate("/class-list")}
					className="w-full lg:w-2/8 2xl:w-1/8 py-3 text-sm 2xl:text-lg bg-[#021B3E] text-white rounded-xl font-semibold border border-gray-200 flex gap-1 justify-center items-center"
				>
					Lihat Semua Kelas <HiOutlineArrowSmallRight />
				</button>
			</div>
		</main>
	);
};

export default ClassList;
