export const Pagination = () => {
	return (
		<>
			<div className="flex flex-col gap-3 border-t border-slate-200 bg-[#f8f9fc] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-sm text-slate-500">
					Menampilkan{" "}
					<span className="font-semibold text-slate-800">3</span> dari{" "}
					<span className="font-semibold text-slate-800">3</span>{" "}
					artikel
				</p>

				<div className="flex items-center -space-x-px">
					<button className="rounded-l-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#4e73df] transition-colors hover:bg-slate-100">
						Sebelumnya
					</button>

					<button className="relative border border-[#4e73df] bg-[#4e73df] px-4 py-2 text-sm font-semibold text-white">
						1
					</button>

					<button className="rounded-r-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#4e73df] transition-colors hover:bg-slate-100">
						Selanjutnya
					</button>
				</div>
			</div>
		</>
	);
};
