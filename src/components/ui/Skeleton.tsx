import type { ReactNode } from "react";

type SkeletonProps = {
	className?: string;
	/** "dark" dipakai di atas latar navy supaya kilauannya tetap terlihat. */
	tone?: "light" | "dark";
};

/**
 * Blok abu-abu dengan kilau yang bergeser dari kiri ke kanan.
 * Atur ukuran lewat className (mis. "h-4 w-32"). Bentuk bawaan rounded-md;
 * kalau className sudah memuat "rounded-*", bentuk bawaan tidak dipakai.
 */
const Skeleton = ({ className = "", tone = "light" }: SkeletonProps) => {
	const rounded = /\brounded/.test(className) ? "" : "rounded-md";
	return (
		<div
			aria-hidden="true"
			className={`skeleton ${tone === "dark" ? "skeleton-dark" : ""} ${rounded} ${className}`}
		/>
	);
};

/**
 * Pembungkus untuk satu area skeleton: memberi tahu screen reader bahwa
 * bagian ini sedang memuat, tanpa membacakan blok-blok kosongnya.
 */
export const SkeletonRegion = ({
	label,
	className,
	children,
}: {
	label: string;
	className?: string;
	children: ReactNode;
}) => (
	<div
		role="status"
		aria-live="polite"
		aria-busy="true"
		className={className}
	>
		<span className="sr-only">{label}</span>
		{children}
	</div>
);

export default Skeleton;
