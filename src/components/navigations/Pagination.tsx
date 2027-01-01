import { apiRequest } from "@/services/apiRequest";
import { useState, useEffect } from "react";

export const Pagination = ({
	limit,
	setOffset,
}: {
	limit: number;
	setOffset: (offset: number) => void;
}) => {
	const [totalArticles, setTotalArticles] = useState(0);
	const [currentPage, setCurrentPage] = useState(1);

	const totalPages = Math.ceil(totalArticles / limit);
	console.log(totalPages, "total pages");
	console.log(currentPage, "current page");

	useEffect(() => {
		async function main() {
			try {
				const result = await apiRequest({
					endpoint: "/api/stats/amount",
					method: "GET",
				});
				setTotalArticles(result.data[0].total_articles);
			} catch (err) {
				console.error(err);
			}
		}

		main();
	}, []);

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
					<button onClick={() => {
						setCurrentPage(currentPage - 1);
						setOffset((currentPage - 2) * limit);
					}} className="rounded-l-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#4e73df] transition-colors hover:bg-slate-100">
						Sebelumnya
					</button>
					{Array.from({ length: totalPages }, (_, index) => {
						const page = index + 1;
						return (
							<button
								key={page}
								onClick={() => {
									setCurrentPage(page);
									setOffset(index * limit);
								}}
								className={`relative border border-[#d4d9e8] px-4 py-2 text-sm font-semibold transition-colors ${
									currentPage === page
										? "bg-[#4e73df] text-white"
										: "bg-white text-[#4e73df] hover:bg-slate-100"
								}`}
							>
								{page}
							</button>
						);
					})}

					<button onClick={() => {
						setCurrentPage(currentPage + 1);
						setOffset((currentPage) * limit);
					}} className="rounded-r-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#4e73df] transition-colors hover:bg-slate-100">
						Selanjutnya
					</button>
				</div>
			</div>
		</>
	);
};
