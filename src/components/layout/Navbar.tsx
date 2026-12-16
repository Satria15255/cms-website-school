import { motion } from "motion/react";
import { MdOutlineLocationOn, MdOutlineLocalPhone } from "react-icons/md";
import { LuClock, LuMail } from "react-icons/lu";
import { GiHamburgerMenu } from "react-icons/gi";
import { useNavigate, NavLink } from "react-router-dom";
import { useState } from "react";
import SidebarNav from "./SidebarNav";

const navLinks = [
	{ to: "/", label: "Home" },
	{ to: "/about-us", label: "About Us" },
	{ to: "/class-list", label: "Classes" },
	{ to: "/news", label: "News" },
	{ to: "/contact", label: "Contact" },
];

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	const navigate = useNavigate();
	return (
		<motion.main
			className="z-100 fixed top-0 w-full border-b border-gray-200"
			initial={{ y: "-100%", opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="bg-[#021B3E] flex justify-between text-xs lg:text-sm items-center px-3 md:px-6 text-white py-1 ">
				<div className="flex gap-4">
					<p className="flex gap-1 items-center">
						<span className="text-[#F4BF46]">
							<MdOutlineLocationOn />
						</span>
						JL.Pendidikan Karakter No 12, Jakarta
					</p>
					<p className="hidden md:flex gap-1 items-center">
						<span className="text-[#F4BF46]">
							<MdOutlineLocalPhone />
						</span>
						+62 8246 0934
					</p>
				</div>
				<div className="flex gap-4">
					<p className="hidden md:flex gap-1 items-center">
						<span className="text-[#F4BF46]">
							<LuMail />
						</span>
						info@gmail.com
					</p>
					<p className="flex gap-1 items-center">
						<span className="text-[#F4BF46]">
							<LuClock />
						</span>
						Sen - Jum : 07.00 - 15.30
					</p>
				</div>
			</div>
			<div className="flex justify-between items-center px-6 py-3 md:py-4 bg-white">
				<div>
					<h1
						onClick={() => navigate("/")}
						className="text-[#021B3E] text-xs lg:text-2xl font-bold"
					>
						SMPN 2 Tambakrejo
					</h1>
				</div>
				<nav className="hidden md:block">
					<ul className="flex text-sm xl:text-lg 2xl:text-xl space-x-6">
						{navLinks.map((link) => (
							<li key={link.to}>
								<NavLink
									to={link.to}
									end={link.to === "/"}
									className={({ isActive }) =>
										`pb-1 border-b-2 transition duration-200 ${
											isActive
												? "border-[#F4BF46] text-[#021B3E] font-semibold"
												: "border-transparent hover:text-[#F4BF46]"
										}`
									}
								>
									{link.label}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>
				<div className="hidden md:block">
					<button className="px-5 py-3 bg-[#F4BF46] text-sm xl:text-lg 2xl:text-xl rounded-lg text-black">
						Hubungi Sekolah
					</button>
				</div>
				<div className="md:hidden flex items-center">
					<button onClick={() => setIsOpen(true)}>
						<GiHamburgerMenu size={25} />
					</button>
				</div>
			</div>
			{isOpen && <SidebarNav onClose={() => setIsOpen(false)} />}
		</motion.main>
	);
};

export default Navbar;
