import { SlideUp } from "@/components/motion/Reveal";
import Header from "./section/Header";
import ClassSection from "./section/ClassSection";
import StandarPembinaan from "./section/StandardPembinaan";
import Contact from "@/pages/public/home/section/ContactSection";

const ClassList = () => {
	return (
		<main className="pt-12">
			<SlideUp>
				<Header />
			</SlideUp>
			<SlideUp>
				<ClassSection />
			</SlideUp>
			<SlideUp>
				<StandarPembinaan />
			</SlideUp>
			<SlideUp>
				<Contact />
			</SlideUp>
		</main>
	);
};

export default ClassList;
