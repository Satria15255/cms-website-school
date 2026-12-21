import { MdOutlineLocationOn, MdOutlineLocalPhone } from "react-icons/md";
import { LuClock, LuMail } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

const Footer = () => {
	const navigate = useNavigate();

	return (
		<div className="bg-[#021B3E] min-h-50   w-full">
			<div className="flex flex-col md:flex-row h-full w-full p-5 space-y-8 justify-between items-start py-12">
				<div className="flex flex-col gap-3 text-white max-w-2xl md:h-10">
					<h1 className="text-3xl md:text-xl lg:text-5xl flex flex-col font-semibold">
						SMP NUSANTARA
						<span className="text-lg md:text-sm lg:text-lg font-semibold text-[#F4BF46]">
							{" "}
							UNGGUL & BERKARAKTER
						</span>
					</h1>
					<p className="text-sm md:text-xs xl:text-sm 2xl:text-lg 2xl:text-lg max-w-lg ">
						{" "}
						Mendidik generasi muda berakhlak mulia, berprestasi
						akademik tinggi, serta berwawasan global berlandaskan
						kearifan budaya nasional.
					</p>
				</div>
				<div className="flex flex-col  text-left gap-3 text-white text-sm lg:text-lg">
					<h1 className="text-2xl md:text-xl lg:text-3xl font-semibold h-10">
						Tautan
					</h1>
					<div className="text-left  space-y-2 text-sm md:text-xs xl:text-sm 2xl:text-lg">
						<ul
							className="hover:text-[#F4BF46] transition duration-200 cursor-pointer"
							onClick={() => navigate("/")}
						>
							Home
						</ul>
						<ul
							className="hover:text-[#F4BF46] transition duration-200 cursor-pointer"
							onClick={() => navigate("/about-us")}
						>
							About Us
						</ul>
						<ul
							className="hover:text-[#F4BF46] transition duration-200 cursor-pointer"
							onClick={() => navigate("/class-list")}
						>
							Classes
						</ul>
						<ul
							className="hover:text-[#F4BF46] transition duration-200 cursor-pointer"
							onClick={() => navigate("/news")}
						>
							News
						</ul>
						<ul
							className="hover:text-[#F4BF46] transition duration-200 cursor-pointer"
							onClick={() => navigate("/contact")}
						>
							Contact
						</ul>
					</div>
				</div>
				<div className="flex flex-col gap-3 text-white text-sm md:text-xs lg:text-lg">
					<h1 className="text-2xl md:text-xl lg:text-3xl font-semibold h-10">
						Kontak & Jam Kerja
					</h1>
					<div className="text-left space-y-2 text-sm md:text-xs xl:text-sm 2xl:text-lg">
						<ul className="flex gap-1 items-center">
							<span className="text-[#F4BF46]">
								<MdOutlineLocationOn size={20} />
							</span>
							JL.Pendidikan Karakter No 12, Jakarta. DKi Jakarta
							10110
						</ul>
						<ul className="flex gap-1 items-center">
							<span className="text-[#F4BF46]">
								<MdOutlineLocalPhone size={20} />
							</span>
							+62 8246 0934
						</ul>
						<ul className="flex gap-1 items-center">
							<span className="text-[#F4BF46]">
								<LuMail size={20} />
							</span>
							info@gmail.com
						</ul>
						<ul className="flex gap-1 items-center">
							<span className="text-[#F4BF46]">
								<LuClock size={20} />
							</span>
							Jam Pelayanan: Senin - Sabtu : 07.00 - 15.30
						</ul>
					</div>
				</div>
			</div>
			<div className="flex flex-col md:flex-row w-full text-xs lg:text-sm items-center px-4 justify-between py-5  border-t text-gray-200">
				<p>
					@ 2026 SMP Nusantara. Hak Cipta di Lindungi Undang - undang
				</p>
				<p>Profil Resmi Institusi Pendidikan Menengah Pertama</p>
			</div>
		</div>
	);
};

export default Footer;
