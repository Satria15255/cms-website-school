import { motion } from "motion/react";
import type { ReactNode } from "react";

// Animasi sederhana untuk halaman publik. Panel admin sengaja tidak memakainya.
// Navbar (slide ke bawah) memakai motion.main langsung di Navbar.tsx, karena
// elemennya position: fixed dan tidak boleh dibungkus div bertransform.
// Kalau pengunjung mengaktifkan "reduce motion" di perangkatnya, gerakan
// otomatis dimatikan lewat <MotionConfig reducedMotion="user"> di PublicLayout.

type RevealProps = {
	children: ReactNode;
	className?: string;
	/** Jeda sebelum animasi mulai (detik). */
	delay?: number;
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Muncul perlahan di tempat (dipakai untuk hero). */
export const FadeIn = ({ children, className, delay = 0 }: RevealProps) => (
	<motion.div
		className={className}
		initial={{ opacity: 0 }}
		animate={{ opacity: 1 }}
		transition={{ duration: 0.9, delay, ease: "easeOut" }}
	>
		{children}
	</motion.div>
);

/** Naik dari bawah sambil memudar masuk, dijalankan saat tampil di layar. */
export const SlideUp = ({
	children,
	className,
	delay = 0,
	distance = 32,
}: RevealProps & { distance?: number }) => (
	<motion.div
		className={className}
		initial={{ opacity: 0, y: distance }}
		whileInView={{ opacity: 1, y: 0 }}
		// once: hanya sekali. margin negatif: mulai saat elemen sudah masuk
		// ±80px, jadi gerakannya tidak habis sebelum terlihat.
		viewport={{ once: true, margin: "0px 0px -80px 0px" }}
		transition={{ duration: 0.6, delay, ease: EASE_OUT }}
	>
		{children}
	</motion.div>
);
