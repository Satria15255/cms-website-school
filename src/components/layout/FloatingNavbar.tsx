import { IoHomeOutline } from "react-icons/io5";
import { RiQuestionnaireLine } from "react-icons/ri";
import { LuNewspaper, LuSchool } from "react-icons/lu";
import { FaPhone } from "react-icons/fa";
import { useNavigate, NavLink } from "react-router-dom";

const navLinks = [
	{ to: "/", label: "Home", icon: <IoHomeOutline /> },
	{ to: "/about-us", label: "About", icon: <RiQuestionnaireLine /> },
	{ to: "/class-list", label: "Classes", icon: <LuSchool /> },
	{ to: "/news", label: "News", icon: <LuNewspaper /> },
	{ to: "/contact", label: "Contact", icon: <FaPhone /> },
];

const FloatingNavbar = () => {
	return (
		<main className="inset-0 md:hidden z-50 flex fixed items-end justify-center">
			<div className="bg-white w-full m-6 h-auto rounded-3xl border border-gray-200 shadow-2xl">
				<nav className=" p-5">
					<ul className="flex items-center text-sm xl:text-lg 2xl:text-xl space-x-6">
						{navLinks.map((link) => (
							<li key={link.to}>
								<NavLink
									to={link.to}
									end={link.to === "/"}
									className={({ isActive }) =>
										`pb-1 border-b-2 transition flex flex-col items-center gap-1 duration-200 ${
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
			</div>
		</main>
	);
};

export default FloatingNavbar;
