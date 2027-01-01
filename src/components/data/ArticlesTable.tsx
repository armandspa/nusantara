import { useEffect, useState } from "react";
import { router } from "next/client";

// components
import Flash from "../ui/Flash";
import { Pagination } from "../navigations/Pagination";

// services
import { apiRequest } from "@/services/apiRequest";

type Article = {
	id: number;
	title: string;
	date: string;
	username: string;
	published: boolean;
};

export const ArticlesTable = () => {
	const [articles, setArticles] = useState<Article[]>([]);
	const [message, setMessage] = useState("");
	const [status, setStatus] = useState(false);
	const [alert, setAlert] = useState(false);

	const limit = 5;
	const [offset, setOffset] = useState(0);

	async function handleDelete({ id }: { id: number }) {
		try {
			const token = localStorage.getItem("token");
			const response = await fetch("/api/articles?id=" + id, {
				method: "DELETE",
				headers: {
					Authorization: `${token}`,
					"Content-Type": "application/json",
				},
			});
			const user = await response.json();
			if (!response.ok) {
				console.log(user);
				return setMessage(user.error);
			}
			setArticles((prevUsers) =>
				prevUsers.filter((article) => article.id !== id),
			);
			setStatus(true);
			setMessage("success");
		} catch (err) {
			console.error(err);
		}
	}

	useEffect(() => {
		async function main() {
			try {
				const result = await apiRequest({
					endpoint: "/api/articles?limit=" + limit + "&offset="+ offset,
					method: "GET",
				});
				setArticles(result.data);
			} catch (err) {
				console.error(err);
			}
		}

		main();
	}, [limit, offset]);

	return (
		<>
			<Flash message={message} status={status} />

			<div className="overflow-x-auto rounded-b-lg border border-slate-200 bg-white shadow-sm">
				<table className="w-full whitespace-nowrap text-left text-sm">
					<thead className="border-b border-slate-200 bg-[#f8f9fc] text-xs uppercase tracking-wider text-slate-600">
						<tr>
							<th className="px-6 py-4 font-bold">No</th>
							<th className="px-6 py-4 font-bold">
								Judul Artikel
							</th>
							<th className="px-6 py-4 font-bold">Penulis</th>
							<th className="px-6 py-4 font-bold">Tanggal</th>
							<th className="px-6 py-4 font-bold">Status</th>
							<th className="px-6 py-4 text-center font-bold">
								Aksi
							</th>
						</tr>
					</thead>

					<tbody className="divide-y divide-slate-200 text-slate-600">
						{articles?.map((article, index) => (
							<tr
								key={article.id}
								className="transition-colors duration-150 hover:bg-[#f8f9fc]"
							>
								<td className="px-6 py-4 tabular-nums text-slate-500">
									{String(index + 1).padStart(2, "0")}
								</td>

								<td className="whitespace-normal px-6 py-4 font-semibold text-slate-800">
									{article.title}
								</td>

								<td className="px-6 py-4">
									<div className="flex items-center gap-3">
										<span className="flex size-8 items-center justify-center rounded-full bg-[#4e73df] text-xs font-bold uppercase text-white">
											{article.username?.charAt(0)}
										</span>
										{article.username}
									</div>
								</td>

								<td className="px-6 py-4 tabular-nums text-slate-600">
									{article.date}
								</td>

								<td className="px-6 py-4">
									<span
										className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
											article.published
												? "bg-emerald-100 text-emerald-700"
												: "bg-amber-100 text-amber-700"
										}`}
									>
										{article.published
											? "Published"
											: "Draft"}
									</span>
								</td>

								<td className="px-6 py-4">
									<div className="flex justify-center gap-2">
										<button
											onClick={() =>
												router.push(
													`/dashboard/articles/${article.id}/edit`,
												)
											}
											className="rounded-md bg-[#4e73df] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2e59d9]"
										>
											Edit
										</button>

										<button
											onClick={() => setAlert(true)}
											className="rounded-md bg-[#e74a3b] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#d52a1a]"
										>
											remove
										</button>
									</div>
									{alert && (
										<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
											<div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
												{/* Icon */}
												<div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
													<svg
														className="h-7 w-7 text-red-600"
														fill="none"
														stroke="currentColor"
														viewBox="0 0 24 24"
													>
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															strokeWidth="2"
															d="M12 9v3m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
														/>
													</svg>
												</div>

												{/* Content */}
												<div className="mt-4 text-center">
													<h3 className="text-lg font-semibold text-gray-900">
														Delete Confirmation
													</h3>

													<p className="mt-2 text-sm leading-relaxed text-gray-500">
														are you sure you want to delete this data
													</p>
												</div>

												{/* Buttons */}
												<div className="mt-6 flex justify-center gap-3">
													<button
														onClick={() =>
															setAlert(false)
														}
														type="button"
														className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
													>
														Cancel
													</button>

													<button
														onClick={() => {
															handleDelete({
																id: article.id,
															})

															setAlert(false)
														}}
														type="button"
														className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
													>
														Yes, Delete
													</button>
												</div>
											</div>
										</div>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			{/* Pagination */}
				<Pagination limit={limit}  setOffset={setOffset} />
		</>
	);
};

