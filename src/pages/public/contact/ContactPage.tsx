import { SlideUp } from "@/components/motion/Reveal";
import Header from "./section/Header";
import Address from "./section/Address";
import Paduan from "./section/Paduan";
import Bantuan from "./section/Bantuan";

const ContactPage = () => {
	return (
		<main>
			<SlideUp>
				<Header />
			</SlideUp>
			<SlideUp>
				<Address />
			</SlideUp>
			<SlideUp>
				<Paduan />
			</SlideUp>
			<SlideUp>
				<Bantuan />
			</SlideUp>
		</main>
	);
};

export default ContactPage;
