import { IoHomeOutline } from "react-icons/io5";
import { RiQuestionnaireLine } from "react-icons/ri";
import { LuNewspaper, LuSchool } from "react-icons/lu";
import { MdOutlineLocationOn, MdOutlineLocalPhone } from "react-icons/md";
import { LuClock, LuMail } from "react-icons/lu";
import { FaPhone } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const navLinks = [
	{ to: "/", label: "Home", icon: <IoHomeOutline /> },
	{ to: "/about-us", label: "About", icon: <RiQuestionnaireLine /> },
	{ to: "/class-list", label: "Classes", icon: <LuSchool /> },
	{ to: "/news", label: "News", icon: <LuNewspaper /> },
	{ to: "/contact", label: "Contact", icon: <FaPhone /> },
];

interface SidebarProps {
	onClose: () => void;
}

const SidebarNav = ({ onClose }: SidebarProps) => {
	return (
		<main
			onClick={onClose}
			className="inset-0 md:hidden z-50 flex bg-black/40 fixed justify-end"
		>
			<div className="bg-white w-3/5 h-screen ">
				<div className="p-4 flex items-center border-b border-gray-200">
					<h1>SMP N 2 Tambakrejo</h1>
				</div>
				<nav className=" p-5">
					<ul className="flex flex-col  text-sm xl:text-lg 2xl:text-xl space-y-6">
						{navLinks.map((link) => (
							<li key={link.to}>
								<NavLink
									to={link.to}
									end={link.to === "/"}
									className={({ isActive }) =>
										`pb-1 border-b-2 transition flex items-center gap-1 duration-200 ${
											isActive
												? "border-[#F4BF46] text-[#021B3E] font-semibold"
												: "border-transparent hover:text-[#F4BF46]"
										}`
									}
								>
									{link.icon}
									{link.label}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>
				<div className="bg-[#021B3E] flex flex-col gap-4 text-xs lg:text-sm items-start px-3 mx-3 rounded-xl h-auto text-white py-3 ">
					<p className="flex gap-1 items-center">
						<span className="text-[#F4BF46]">
							<MdOutlineLocationOn />
						</span>
						JL.Pendidikan Karakter No 12, Jakarta
					</p>
					<p className=" flex gap-1 items-center">
						<span className="text-[#F4BF46]">
							<MdOutlineLocalPhone />
						</span>
						+62 8246 0934
					</p>

					<p className=" flex gap-1 items-center">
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
		</main>
	);
};

export default SidebarNav;
