import { FadeIn, SlideUp } from "@/components/motion/Reveal";
import HeroSection from "@/pages/public/home/section/HeroSection";
import AboutUs from "@/pages/public/home/section/AboutUs";
import Affirmation from "@/pages/public/home/section/Affirmation";
import Teacher from "@/pages/public/home/section/Teacher";
import ClassList from "@/pages/public/home/section/ClassList";
import NewsSection from "@/pages/public/home/section/NewsSection";
import ContactSection from "@/pages/public/home/section/ContactSection";

const HomePage = () => {
	return (
		<div className="flex justify-center">
			<div className="w-full ">
				<FadeIn>
					<HeroSection />
				</FadeIn>
				<SlideUp>
					<AboutUs />
				</SlideUp>
				<SlideUp>
					<Affirmation />
				</SlideUp>
				<SlideUp>
					<Teacher />
				</SlideUp>
				<SlideUp>
					<ClassList />
				</SlideUp>
				<SlideUp>
					<NewsSection />
				</SlideUp>
				<SlideUp>
					<ContactSection />
				</SlideUp>
			</div>
		</div>
	);
};

export default HomePage;
