import Skeleton, { SkeletonRegion } from "@/components/ui/Skeleton";

// Skeleton panel admin. Tanpa animasi masuk (sesuai permintaan), hanya kilau
// skeleton. Potongan kecil (stats, tabel, form) dirangkai jadi skeleton per
// halaman di bagian bawah file.

const repeat = (n: number) => Array.from({ length: n }, (_, i) => i);
const CARD = "rounded-xl border border-gray-200 bg-white shadow-sm";

/* ---------- Potongan dasar ---------- */

// Baris judul halaman (judul + tombol aksi), dipakai saat header ikut dimuat
export const PageHeaderSkeleton = () => (
	<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
		<div className="space-y-3">
			<Skeleton className="h-3 w-28" />
			<Skeleton className="h-8 w-64" />
			<Skeleton className="h-4 w-80 max-w-full" />
		</div>
		<Skeleton className="h-10 w-36 rounded-lg" />
	</div>
);

export const StatsSkeleton = ({ count = 4 }: { count?: number }) => (
	<section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
		{repeat(count).map((i) => (
			<div key={i} className={`${CARD} p-5`}>
				<div className="flex items-start justify-between gap-2">
					<Skeleton className="h-3 w-24" />
					<Skeleton className="size-9 rounded-lg" />
				</div>
				<Skeleton className="mt-4 h-8 w-28" />
				<Skeleton className="mt-3 h-3 w-36" />
			</div>
		))}
	</section>
);

export const FilterBarSkeleton = () => (
	<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
		<div className="flex gap-2">
			{repeat(4).map((i) => (
				<Skeleton key={i} className="h-9 w-20 rounded-lg" />
			))}
		</div>
		<Skeleton className="h-10 w-full rounded-lg md:w-72" />
	</div>
);

export const TableSkeleton = ({
	rows = 6,
	cols = 5,
}: {
	rows?: number;
	cols?: number;
}) => (
	<div className={`${CARD} overflow-hidden`}>
		<div className="flex items-center gap-4 border-b border-gray-200 bg-gray-50 px-5 py-3">
			{repeat(cols).map((i) => (
				<Skeleton key={i} className="h-3 flex-1" />
			))}
		</div>
		{repeat(rows).map((r) => (
			<div
				key={r}
				className="flex items-center gap-4 border-b border-gray-100 px-5 py-4 last:border-b-0"
			>
				{repeat(cols).map((c) => (
					<Skeleton
						key={c}
						className={`h-4 ${c === 0 ? "flex-[2]" : "flex-1"}`}
					/>
				))}
			</div>
		))}
	</div>
);

export const CardGridSkeleton = ({ count = 8 }: { count?: number }) => (
	<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
		{repeat(count).map((i) => (
			<div key={i} className={`${CARD} space-y-4 p-5`}>
				<div className="flex items-center justify-between">
					<Skeleton className="h-6 w-24" />
					<Skeleton className="h-5 w-16 rounded-full" />
				</div>
				<Skeleton className="h-4 w-3/4" />
				<Skeleton className="h-4 w-1/2" />
				<Skeleton className="h-2 w-full rounded-full" />
			</div>
		))}
	</div>
);

export const FormSkeleton = ({ fields = 4 }: { fields?: number }) => (
	<div className={`${CARD} space-y-5 p-6`}>
		<Skeleton className="h-5 w-48" />
		<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
			{repeat(fields).map((i) => (
				<div key={i} className="space-y-2">
					<Skeleton className="h-3 w-28" />
					<Skeleton className="h-10 w-full rounded-lg" />
				</div>
			))}
		</div>
		<div className="flex justify-end">
			<Skeleton className="h-10 w-32 rounded-lg" />
		</div>
	</div>
);

const ListCardSkeleton = ({ rows = 4 }: { rows?: number }) => (
	<div className={`${CARD} p-5`}>
		<Skeleton className="h-5 w-40" />
		<div className="mt-5 space-y-4">
			{repeat(rows).map((i) => (
				<div key={i} className="flex items-center gap-3">
					<Skeleton className="size-10 shrink-0 rounded-lg" />
					<div className="flex-1 space-y-2">
						<Skeleton className="h-4 w-4/5" />
						<Skeleton className="h-3 w-1/2" />
					</div>
					<Skeleton className="h-6 w-16 rounded-full" />
				</div>
			))}
		</div>
	</div>
);

/* ---------- Skeleton per halaman admin ---------- */
// Header halaman tetap dirender aslinya (ia tidak menunggu data), jadi
// skeleton ini hanya menggantikan bagian di bawah header.

export const NewsLoadingSkeleton = () => (
	<SkeletonRegion label="Memuat berita" className="flex flex-col gap-6">
		<StatsSkeleton />
		<TableSkeleton rows={6} cols={5} />
	</SkeletonRegion>
);

export const RombelLoadingSkeleton = () => (
	<SkeletonRegion label="Memuat data rombel" className="flex flex-col gap-8">
		<StatsSkeleton />
		<FormSkeleton fields={4} />
		<FilterBarSkeleton />
		<CardGridSkeleton count={8} />
	</SkeletonRegion>
);

export const DirectoryLoadingSkeleton = () => (
	<SkeletonRegion label="Memuat direktori" className="flex flex-col gap-8">
		<StatsSkeleton />
		<FormSkeleton fields={6} />
		<TableSkeleton rows={7} cols={5} />
	</SkeletonRegion>
);

export const OrgLoadingSkeleton = () => (
	<SkeletonRegion
		label="Memuat struktur organisasi"
		className="flex flex-col gap-8"
	>
		<StatsSkeleton />
		<FormSkeleton fields={4} />
		<div className={`${CARD} flex flex-col items-center gap-6 p-8`}>
			<Skeleton className="h-16 w-64 rounded-xl" />
			<div className="flex w-full flex-wrap justify-center gap-4">
				{repeat(3).map((i) => (
					<Skeleton key={i} className="h-24 w-56 rounded-xl" />
				))}
			</div>
		</div>
		<TableSkeleton rows={5} cols={5} />
	</SkeletonRegion>
);

export const AuditLoadingSkeleton = () => (
	<SkeletonRegion label="Memuat log aktivitas" className="flex flex-col gap-6">
		<StatsSkeleton />
		<FilterBarSkeleton />
		<TableSkeleton rows={8} cols={5} />
	</SkeletonRegion>
);

// Dashboard memuat seluruh halaman sekaligus, jadi seluruh layoutnya ditiru
export const DashboardSkeleton = () => (
	<SkeletonRegion label="Memuat dashboard" className="flex flex-col gap-8">
		<StatsSkeleton />
		<section className="space-y-4">
			<Skeleton className="h-5 w-32" />
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{repeat(4).map((i) => (
					<div key={i} className={`${CARD} flex items-center gap-3 p-4`}>
						<Skeleton className="size-10 shrink-0 rounded-lg" />
						<div className="flex-1 space-y-2">
							<Skeleton className="h-4 w-3/4" />
							<Skeleton className="h-3 w-1/2" />
						</div>
					</div>
				))}
			</div>
		</section>
		<div className="grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">
			<ListCardSkeleton rows={4} />
			<ListCardSkeleton rows={4} />
		</div>
	</SkeletonRegion>
);

// Profil sekolah & pengaturan kontak: halaman ini return lebih awal saat
// memuat, jadi header ikut digantikan.
export const ProfilePageSkeleton = () => (
	<SkeletonRegion label="Memuat profil sekolah" className="flex flex-col gap-6">
		<PageHeaderSkeleton />
		<StatsSkeleton />
		<div className="flex gap-2">
			{repeat(4).map((i) => (
				<Skeleton key={i} className="h-10 w-28 rounded-lg" />
			))}
		</div>
		<FormSkeleton fields={6} />
	</SkeletonRegion>
);

export const ContactSettingsPageSkeleton = () => (
	<SkeletonRegion
		label="Memuat pengaturan kontak"
		className="flex flex-col gap-6"
	>
		<PageHeaderSkeleton />
		<StatsSkeleton />
		<div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_380px]">
			<div className="flex flex-col gap-6">
				<FormSkeleton fields={4} />
				<FormSkeleton fields={2} />
				<FormSkeleton fields={4} />
			</div>
			<div className="flex flex-col gap-6">
				<div className={`${CARD} space-y-4 p-5`}>
					<Skeleton className="h-5 w-32" />
					<Skeleton className="h-40 w-full rounded-lg" />
				</div>
				<Skeleton className="h-28 w-full rounded-xl" />
			</div>
		</div>
	</SkeletonRegion>
);

// Cadangan saat kode halaman admin (lazy) masih diunduh. Dipasang di
// AdminLayout supaya sidebar dan header tetap tampil selama menunggu.
export const AdminPageFallback = () => (
	<SkeletonRegion label="Memuat halaman" className="flex flex-col gap-6">
		<PageHeaderSkeleton />
		<StatsSkeleton />
		<TableSkeleton rows={6} cols={5} />
	</SkeletonRegion>
);
