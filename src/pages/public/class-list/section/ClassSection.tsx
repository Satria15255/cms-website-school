import { classService } from "@/features/classes/services/class.service";
import { useAsync } from "@/hooks/useAsync";
import ClassContainer from "@/features/classes/components/ClassContainer";
import { ClassSectionSkeleton } from "@/components/skeletons/PublicSkeletons";
import LoadError from "@/components/common/LoadError";

const ClassSection = () => {
	const {
		data: levels,
		loading,
		error,
	} = useAsync(classService.getPublicLevels);

	return (
		<main className="p-4 2xl:p-12 flex flex-col gap-4 w-full min-h-screen justify-center">
			{loading ? (
				<ClassSectionSkeleton />
			) : error || !levels ? (
				<LoadError message="Daftar kelas gagal dimuat. Muat ulang halaman." />
			) : (
				levels.map((c) => (
					<div key={c.id} className="w-full">
						<ClassContainer classList={c} />
					</div>
				))
			)}
		</main>
	);
};

export default ClassSection;
