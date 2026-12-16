import { TfiLayoutLineSolid } from "react-icons/tfi";
import { HiOutlineArrowSmallRight } from "react-icons/hi2";
import { MdOutlineMessage } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import Summary from "./Summary";

const HeroSection = () => {
	const navigate = useNavigate();
	return (
		<main className=" relative pt-12 md:mt-12  pb-12 h-250 md:h-180 lg:h-230 2xl:h-280 place-items-center">
			<div className="w-full">
				<img
					src="/heroImage.webp"
					alt=""
					className="absolute object-cover inset-0 w-full h-180 md:h-140 lg:h-180 2xl:h-230 object-top"
				/>
				<div className="absolute w-full h-170 md:h-130 lg:h-170 2xl:h-230 bg-gradient-to-r from-black/90 via-black/50 via-45% to-transparent" />
				<div className="relative z-10 text-white xl:max-w-2/3 2xl:max-w-1/2 w-full p-8  h-130 md:h-100 lg:h-150 2xl:h-230 space-y-5 flex flex-col justify-center">
					<p className="text-xs lg:text-sm font-semibold flex items-center gap-1 lg:gap-3">
						<span className="flex text-[#D5A32C] text-xs lg:text-3xl">
							<TfiLayoutLineSolid />
							<TfiLayoutLineSolid />
						</span>
						PENDIDIKAN BERKARAKTER & BERPRESTASI
					</p>
					<h1 className="text-3xl xl:text-6xl 2xl:text-7xl  font-serif">
						<span className="">Membimbing Generasi Muda,</span>
						<span className="text-[#F4BF46] lg:text-[#B8890B]">
							Membentuk Masa Depan Mulia
						</span>
					</h1>
					<p className="text-sm 2xl:text-lg max-w-2xl ">
						Lingkungan belajar yang hangat, suportif, dan adaptif
						untuk menggali potensi setiap siswa jenjang SMP menuju
						karakter unggul dan berdaya saing.
					</p>
					<div className="flex  text-sm md:text-xs lg:text-lg   gap-3 w-full xl:w-3/5">
						<button
							onClick={() => navigate("/about-us")}
							className="flex gap-2 justify-center items-center w-1/2 py-3 bg-transparent border border-white  text-white rounded-lg font-semibold"
						>
							Kenali Sekolah <HiOutlineArrowSmallRight />
						</button>
						<button
							onClick={() => navigate("/contact")}
							className="flex gap-2 justify-center items-center w-1/2 py-3 bg-[#F4BF46]  text-black rounded-lg font-semibold"
						>
							Hubungi Sekolah <MdOutlineMessage />
						</button>
					</div>
				</div>
			</div>
			<div className="absolute flex items-end inset-0   p-8  ">
				<Summary />
			</div>
		</main>
	);
};

export default HeroSection;
