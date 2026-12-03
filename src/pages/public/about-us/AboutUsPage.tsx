import { SlideUp } from "@/components/motion/Reveal";
import Header from "./section/Header";
import History from "./section/History";
import VisiMisi from "./section/VisiMisi";
import SchoolValue from "./section/SchoolValue";
import WelcomeMessage from "./section/WelcomeMessage";
import TenagaPendidik from "./section/TenagaPendidik";
import Organization from "./section/Organization";
import Contact from "@/pages/public/home/section/ContactSection";

const AboutUsPage = () => {
	return (
		<div className="flex flex-col space-y-8 pt-12">
			<SlideUp>
				<Header />
			</SlideUp>
			<SlideUp>
				<History />
			</SlideUp>
			<SlideUp>
				<VisiMisi />
			</SlideUp>
			<SlideUp>
				<SchoolValue />
			</SlideUp>
			<SlideUp>
				<WelcomeMessage />
			</SlideUp>
			<SlideUp>
				<TenagaPendidik />
			</SlideUp>
			<SlideUp>
				<Organization />
			</SlideUp>
			<SlideUp>
				<Contact />
			</SlideUp>
		</div>
	);
};

export default AboutUsPage;
