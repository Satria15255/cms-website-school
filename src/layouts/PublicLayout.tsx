import { Outlet } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/common/ScrollToTop";
import { SlideUp } from "@/components/motion/Reveal";

// reducedMotion="user": pengunjung yang mematikan animasi di perangkatnya
// tidak akan melihat gerakan slide (hanya perubahan transparansi).
const PublicLayout = () => (
	<MotionConfig reducedMotion="user">
		<div>
			<ScrollToTop />
			<Navbar />
			<Outlet />
			<SlideUp>
				<Footer />
			</SlideUp>
		</div>
	</MotionConfig>
);

export default PublicLayout;
