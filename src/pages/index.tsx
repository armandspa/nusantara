import { Footer } from "@/components/faces/Footer";
import Header from "@/components/faces/Header";
import ArticleCard from "@/components/faces/articles/ArticleCard";

export default function Home() {
	return (
		<>
			{/* header */}
			<Header />

			<section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-6xl">
					{/* <!-- Header --> */}
					<div className="mb-10 text-center">
						<h2 className="text-2xl font-bold capitalize tracking-wide text-gray-800">
							Artikel <span className="text-sky-500">Terbaru</span> 
						</h2>

						<div className="mx-auto mt-2 flex items-center justify-center gap-1">
							<span className="h-px w-8 bg-gray-300"></span>
							<span className="h-2 w-2 rounded-full border border-sky-400"></span>
							<span className="h-px w-8 bg-gray-300"></span>
						</div>

						<p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-400">
							Jelajahi beragam artikel menarik dan informasi terkini. Dapatkan wawasan baru, temukan inspirasi, dan perluas pengetahuan melalui setiap tulisan yang kami hadirkan.
						</p>
					</div>

					{/* Articles */}
					<ArticleCard />

					<div className="mt-10 flex items-center justify-center gap-2">
						<a
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-sm text-gray-500 transition hover:border-sky-500 hover:text-sky-500"
						>
							&laquo;
						</a>

						<a
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded border border-sky-500 bg-sky-500 text-sm font-semibold text-white"
						>
							1
						</a>

						<a
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-sm text-gray-500 transition hover:border-sky-500 hover:text-sky-500"
						>
							2
						</a>

						<a
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-sm text-gray-500 transition hover:border-sky-500 hover:text-sky-500"
						>
							3
						</a>

						<a
							href="#"
							className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-sm text-gray-500 transition hover:border-sky-500 hover:text-sky-500"
						>
							&raquo;
						</a>
					</div>
				</div>
			</section>

			{/* footer */}
			<Footer />
		</>
	);
}
