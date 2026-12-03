import Skeleton, { SkeletonRegion } from "@/components/ui/Skeleton";

// Skeleton halaman publik. Ukurannya meniru komponen aslinya supaya layout
// tidak melompat saat data tiba. Tiap grup dibungkus SkeletonRegion; kelas
// grid dipasang di pembungkus itu, jadi cukup gantikan <section> aslinya.

const repeat = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ---------- Berita ---------- */

export const NewsCardSkeleton = () => (
	<div className="flex h-110 w-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg md:h-80 lg:min-h-140">
		<Skeleton className="h-50 w-full rounded-none md:h-40 lg:h-70" />
		<div className="flex flex-col gap-3 p-3 lg:p-6">
			<Skeleton className="h-3 w-24" />
			<Skeleton className="h-5 w-full" />
			<Skeleton className="h-5 w-4/5" />
			<Skeleton className="h-3 w-full md:hidden" />
			<Skeleton className="h-3 w-2/3 md:hidden" />
			<Skeleton className="mt-2 h-4 w-36" />
		</div>
	</div>
);

export const NewsGridSkeleton = ({
	count = 3,
	className = "grid grid-cols-1 gap-5 md:grid-cols-3",
}: {
	count?: number;
	className?: string;
}) => (
	<SkeletonRegion label="Memuat berita" className={`w-full ${className}`}>
		{repeat(count).map((i) => (
			<NewsCardSkeleton key={i} />
		))}
	</SkeletonRegion>
);

export const LatestNewsSkeleton = () => (
	<SkeletonRegion
		label="Memuat berita terbaru"
		className="flex h-auto w-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white md:w-4/5 md:flex-row 2xl:h-150"
	>
		<Skeleton className="min-h-48 w-full rounded-none md:min-h-80 md:w-1/2 2xl:w-4/7" />
		<div className="flex w-full flex-col justify-between gap-6 p-4 md:w-1/2 md:p-8 2xl:w-3/7">
			<div className="space-y-4">
				<Skeleton className="h-4 w-56" />
				<Skeleton className="h-8 w-full" />
				<Skeleton className="h-8 w-5/6" />
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-2/3" />
			</div>
			<Skeleton className="h-11 w-full rounded-xl lg:w-1/2" />
		</div>
	</SkeletonRegion>
);

export const NewsDetailSkeleton = () => (
	<SkeletonRegion label="Memuat berita" className="w-full space-y-5">
		<div className="space-y-4">
			<Skeleton className="h-4 w-40" />
			<Skeleton className="h-9 w-full" />
			<Skeleton className="h-9 w-3/4" />
			<Skeleton className="h-4 w-56" />
		</div>
		<Skeleton className="aspect-video w-full rounded-2xl" />
		<Skeleton className="h-28 w-full rounded-xl" />
		<div className="space-y-3">
			{repeat(8).map((i) => (
				<Skeleton
					key={i}
					className={`h-4 ${i % 4 === 3 ? "w-2/3" : "w-full"}`}
				/>
			))}
		</div>
	</SkeletonRegion>
);

/* ---------- Guru & tenaga kependidikan ---------- */

// Kartu guru di beranda
export const TeacherGridSkeleton = ({ count = 8 }: { count?: number }) => (
	<SkeletonRegion
		label="Memuat daftar guru"
		className="grid w-full grid-cols-2 place-items-center gap-2 md:grid-cols-4 lg:gap-5 lg:px-12"
	>
		{repeat(count).map((i) => (
			<div
				key={i}
				className="flex min-h-50 w-full flex-col items-center justify-center gap-5 rounded-xl border border-gray-200 bg-white p-2 py-4 lg:py-12 lg:shadow-lg"
			>
				<Skeleton className="h-15 w-15 rounded-full lg:h-30 lg:w-30" />
				<div className="flex w-full flex-col items-center gap-2">
					<Skeleton className="h-4 w-4/5 lg:h-6" />
					<Skeleton className="h-4 w-1/2 rounded-full" />
					<Skeleton className="h-3 w-2/3" />
				</div>
			</div>
		))}
	</SkeletonRegion>
);

// Kartu guru di halaman Tentang Kami
export const TeacherCardsSkeleton = ({ count = 8 }: { count?: number }) => (
	<SkeletonRegion
		label="Memuat tenaga pendidik"
		className="grid w-full grid-cols-2 place-items-center gap-2 md:grid-cols-4 lg:gap-5"
	>
		{repeat(count).map((i) => (
			<div
				key={i}
				className="flex h-70 w-full flex-col items-center justify-center gap-4 rounded-xl border border-gray-200 bg-white p-2 py-4 lg:p-8 lg:py-12 lg:shadow-lg"
			>
				<Skeleton className="size-17 rounded-full" />
				<Skeleton className="h-4 w-1/2 rounded-full" />
				<Skeleton className="h-5 w-4/5" />
				<Skeleton className="h-3 w-2/3" />
			</div>
		))}
	</SkeletonRegion>
);

export const StaffCardsSkeleton = ({ count = 3 }: { count?: number }) => (
	<SkeletonRegion
		label="Memuat tenaga kependidikan"
		className="grid w-full grid-cols-1 place-items-center gap-2 md:grid-cols-3 lg:gap-5"
	>
		{repeat(count).map((i) => (
			<div
				key={i}
				className="flex h-auto w-full flex-col items-center justify-center gap-5 rounded-xl border border-gray-200 bg-[#EBF1FF] p-2 py-4 lg:h-70 lg:p-8 lg:py-12"
			>
				<div className="flex w-full items-center gap-4">
					<Skeleton className="size-15 shrink-0 rounded-xl lg:size-20" />
					<div className="flex w-full flex-col gap-2">
						<Skeleton className="h-4 w-1/2 rounded-full" />
						<Skeleton className="h-5 w-4/5" />
					</div>
				</div>
				<Skeleton className="h-3 w-3/4" />
			</div>
		))}
	</SkeletonRegion>
);

/* ---------- Kelas ---------- */

// Kartu tingkat di beranda
export const ClassLevelsSkeleton = ({ count = 3 }: { count?: number }) => (
	<SkeletonRegion
		label="Memuat daftar kelas"
		className="grid w-full grid-cols-1 gap-5 lg:grid-cols-3 lg:px-12"
	>
		{repeat(count).map((i) => (
			<div
				key={i}
				className="flex h-60 w-full flex-col justify-between rounded-xl bg-white p-3 lg:h-90 lg:p-6"
			>
				<Skeleton className="h-4 w-28" />
				<div className="space-y-3">
					<Skeleton className="h-7 w-2/3" />
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-4/5" />
				</div>
				<Skeleton className="h-16 w-full rounded-xl" />
			</div>
		))}
	</SkeletonRegion>
);

// Halaman daftar kelas: satu blok per jenjang, masing-masing 4 kartu rombel
export const ClassSectionSkeleton = ({ count = 2 }: { count?: number }) => (
	<SkeletonRegion
		label="Memuat daftar kelas"
		className="flex w-full flex-col gap-4"
	>
		{repeat(count).map((i) => (
			<div key={i} className="flex flex-col gap-5 rounded-xl md:p-8">
				<div className="flex w-full flex-col gap-4 md:flex-row md:justify-between">
					<div className="flex w-full flex-col gap-3">
						<Skeleton className="h-6 w-40 rounded-full" />
						<Skeleton className="h-9 w-3/4 max-w-xl" />
						<Skeleton className="h-4 w-full max-w-xl" />
						<Skeleton className="h-4 w-2/3 max-w-xl" />
					</div>
					<Skeleton className="h-18 w-full rounded-lg md:w-90" />
				</div>
				<div className="grid w-full grid-cols-1 gap-3 lg:grid-cols-4">
					{repeat(4).map((j) => (
						<div
							key={j}
							className="flex h-70 w-full flex-col justify-between gap-5 rounded-lg border-t-8 border-gray-200 p-4 shadow-lg md:h-90 md:p-8"
						>
							<div className="flex items-center justify-between">
								<Skeleton className="h-8 w-28" />
								<Skeleton className="h-6 w-16 rounded-xl" />
							</div>
							<div className="space-y-4">
								<Skeleton className="h-10 w-4/5" />
								<Skeleton className="h-10 w-3/5" />
							</div>
							<div className="flex items-center justify-between">
								<Skeleton className="h-5 w-24" />
								<Skeleton className="h-6 w-20 rounded-xl" />
							</div>
						</div>
					))}
				</div>
			</div>
		))}
	</SkeletonRegion>
);

/* ---------- Nilai sekolah ---------- */

// Ringkasan di dalam hero (beranda)
export const SummarySkeleton = ({ count = 4 }: { count?: number }) => (
	<>
		{repeat(count).map((i) => (
		<div
			key={i}
			className="flex h-auto flex-col space-y-3 rounded-lg p-5 lg:space-y-6"
		>
			<div className="flex items-center gap-4">
				<Skeleton className="size-15 shrink-0 rounded-lg xl:size-20" />
				<Skeleton className="h-5 w-3/5" />
			</div>
			<Skeleton className="hidden h-4 w-full md:block" />
			<Skeleton className="hidden h-4 w-4/5 md:block" />
			<Skeleton className="h-4 w-full md:hidden" />
		</div>
		))}
	</>
);

// Empat Pilar di halaman Tentang Kami
export const SchoolValueSkeleton = ({ count = 4 }: { count?: number }) => (
	<SkeletonRegion
		label="Memuat nilai sekolah"
		className="grid grid-cols-2 gap-3 md:grid-cols-4"
	>
		{repeat(count).map((i) => (
			<div
				key={i}
				className="flex min-h-60 flex-col space-y-4 rounded-lg bg-[#EBF1FF] p-5 md:h-60 lg:h-80 xl:min-h-100 2xl:min-h-90"
			>
				<Skeleton className="size-15 rounded-lg xl:size-20" />
				<Skeleton className="h-6 w-4/5 " />
				<Skeleton className="h-4 w-full " />
				<Skeleton className="h-4 w-5/6 " />
			</div>
		))}
	</SkeletonRegion>
);

/* ---------- Kontak ---------- */

export const ContactCardsSkeleton = ({ count = 3 }: { count?: number }) => (
	<SkeletonRegion
		label="Memuat kanal kontak"
		className="flex w-full flex-col gap-3 md:flex-row md:gap-5"
	>
		{repeat(count).map((i) => (
			<div
				key={i}
				className="flex min-h-100 w-full flex-col justify-between rounded-2xl bg-white p-5 py-6 shadow-2xl"
			>
				<div className="flex items-center justify-between">
					<Skeleton className="size-12 rounded-xl" />
					<Skeleton className="h-9 w-28 rounded-xl" />
				</div>
				<div className="space-y-3">
					<Skeleton className="h-7 w-4/5" />
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-3/4" />
				</div>
				<Skeleton className="h-20 w-full rounded-xl" />
				<Skeleton className="h-12 w-full rounded-xl" />
			</div>
		))}
	</SkeletonRegion>
);
