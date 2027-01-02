import { useEffect, useState } from "react";
import Image from "next/image";

import { publicRequest } from "@/services/publicRequest";

interface Article {
	id: number;
	title: string;
	content: string;
	date: string;
	thumbnail: string;
}

export default function ArticleCard() {
	const [articles, setArticles] = useState<Article[]>([]);

	useEffect(() => {
		async function Main() {
			try {
				const result = await publicRequest({
					endpoint: "/api/articles",
					method: "GET",
				});

				setArticles(result.data);
			} catch (err) {
				console.error(err);
			}
		}
		Main();
	}, []);

	return (
		<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{articles.map((article) => (
				<div key={article.id}>
					<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
						{/* <!-- Image --> */}
						<div className="relative h-52 overflow-hidden sm:h-44">
							<Image
								src={`${process.env.NEXT_PUBLIC_API_URL}${article.thumbnail}`}
								alt={article.title}
								width={400}
								height={300}
								unoptimized
								className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
							/>

							{/* <!-- Image Information --> */}
							<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
								<span>
									{new Date(article.date).toLocaleDateString(
										"id-ID",
										{
											day: "2-digit",
											month: "long",
											year: "numeric",
										},
									)}
								</span>
								<div className="flex gap-3">
									<span>♥ 50</span>
									<span>● 12</span>
								</div>
							</div>
						</div>

						{/* <!-- Content --> */}
						<div className="p-4">
							<h3 className="mb-2 text-base capitalize font-semibold text-gray-700 transition group-hover:text-sky-500">
								{article.title}
							</h3>

							<div className="mb-4 text-sm text-gray-400 line-clamp-3">
								<p>
									Lorem ipsum dolor sit amet consectetur
									adipisicing elit. Voluptatibus corrupti
									impedit doloribus accusantium vitae!
									Assumenda officia accusamus repudiandae
									numquam aliquam explicabo? Corrupti
									explicabo ab dicta inventore tempore quas
									laborum vitae?
								</p>
							</div>
							<div className="flex items-center justify-between">
								<a
									href="#"
									className="bg-gray-800 px-3 py-2 text-xs font-medium text-white transition hover:bg-sky-500"
								>
									Read More
								</a>

								<div className="flex items-center gap-2 text-xs text-gray-400">
									<span>Share:</span>
									<a
										href="#"
										className="font-bold text-sky-500"
									>
										f
									</a>
									<a
										href="#"
										className="font-bold text-sky-500"
									>
										♥
									</a>
									<a
										href="#"
										className="font-bold text-sky-500"
									>
										X
									</a>
								</div>
							</div>
						</div>
					</article>
				</div>
			))}
		</div>
	);
}
