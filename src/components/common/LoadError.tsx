const LoadError = ({ message }: { message: string }) => (
	<p
		role="alert"
		className="w-full rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-500"
	>
		{message}
	</p>
);

export default LoadError;
