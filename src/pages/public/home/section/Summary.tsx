import { profileService } from "@/features/school-profile/services/profile.service";
import { useAsync } from "@/hooks/useAsync";
import { SummarySkeleton } from "@/components/skeletons/PublicSkeletons";
const Summary = () => {
	const { data: values, loading } = useAsync(profileService.getValues);
	return (
		<main>
			<div
				aria-busy={loading}
				className="grid grid-cols-2 bg-white md:grid-cols-4 gap-3 p-3 lg:space-x-4 h-auto lg:px-12 shadow-2xl rounded-2xl"
			>
				{loading && <SummarySkeleton />}
				{values?.map((s) => (
					<div
						key={s.id}
						className=" flex flex-col space-y-1 lg:space-y-4 2xl:space-y-6 p-3 2xl:p-5 rounded-lg h-auto"
					>
						<div className="flex flex-col 2xl:flex-row items-center gap-4">
							<div className="bg-[#1B3054] p-2 w-15 h-15 xl:w-20 xl:h-20 flex justify-center rounded-lg items-center">
								<p className=" text-[#F4BF46] text-2xl lg:text-4xl">
									{s.icon}
								</p>
							</div>
							<p className="text-sm text-center 2xl:text-left md:text-sm  h-9 xl:h-12 2xl:h-15 flex items-center xl:text-lg 2xl:text-2xl font-semibold">
								{s.title}
							</p>
						</div>
						<p className="hidden 2xl:block text-sm md:text-xs  lg:text-lg xl:text-sm text-gray-500">
							{s.description}
						</p>
						<p className="text-xs text-center lg:text-sm 2xl:hidden text-gray-500">
							{s.description2}
						</p>
					</div>
				))}
			</div>
		</main>
	);
};

export default Summary;
