import { SlideUp } from "@/components/motion/Reveal";
import Header from "./section/Header";
import NewsSection from "./section/NewsSection";
import NewsContact from "./section/ContactNews";

const NewsPage = () => {
	return (
		<div className="pt-16">
			<SlideUp>
				<Header />
			</SlideUp>
			<SlideUp>
				<NewsSection />
			</SlideUp>
			<SlideUp>
				<NewsContact />
			</SlideUp>
		</div>
	);
};

export default NewsPage;
