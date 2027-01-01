import { Footer } from "@/components/faces/Footer";
import Header from "@/components/faces/Header";

export default function Home() {
	return (
		<>
		<Header />
			<section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-6xl">
					{/* <!-- Header --> */}
					<div className="mb-10 text-center">
						<h2 className="text-2xl font-bold uppercase tracking-wide text-gray-800">
							Our <span className="text-sky-500">News</span>
						</h2>

						<div className="mx-auto mt-2 flex items-center justify-center gap-1">
							<span className="h-px w-8 bg-gray-300"></span>
							<span className="h-2 w-2 rounded-full border border-sky-400"></span>
							<span className="h-px w-8 bg-gray-300"></span>
						</div>

						<p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-400">
							Here are many collection of passages of Lorem Ipsum
							available, but the majority have suffered alteration
							in some form by injected humour or randomised words
							which dont look even slightly believable.
						</p>
					</div>

					{/* <!-- Articles Grid --> */}
					<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{/* <!-- Article 1 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							{/* <!-- Image --> */}
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800"
									alt="Mountain landscape"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>

								{/* <!-- Image Information --> */}
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>15 JAN 2026</span>
									<div className="flex gap-3">
										<span>♥ 50</span>
										<span>● 12</span>
									</div>
								</div>
							</div>

							{/* <!-- Content --> */}
							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Random text. It has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									Many desktop publishing packages and web
									page editors now use Lorem Ipsum as their
									default model text. Various versions have
									evolved over the years.
								</p>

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

						{/* <!-- Article 2 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
									alt="Modern interior"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>10 JAN 2026</span>
									<div className="flex gap-3">
										<span>♥ 35</span>
										<span>● 08</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Shakar text. It has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									But I must explain to you how all this
									mistaken idea of denouncing pleasure and
									praising pain was born.
								</p>

								<div className="flex items-center justify-between">
									<a
										href="#"
										className="bg-sky-500 px-3 py-2 text-xs font-medium text-white transition hover:bg-gray-800"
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

						{/* <!-- Article 3 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800"
									alt="Luxury living room"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>05 JAN 2026</span>
									<div className="flex gap-3">
										<span>♥ 40</span>
										<span>● 15</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Ami to jani text. It has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									There are many variations of passages of
									Lorem Ipsum available, but the majority have
									suffered alteration in some form.
								</p>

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

						{/* <!-- Article 4 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800"
									alt="Bedroom interior"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>01 JAN 2026</span>
									<div className="flex gap-3">
										<span>♥ 42</span>
										<span>● 10</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Tahsan it has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									Contrary to popular belief, Lorem Ipsum is
									not simply random text. It has roots in
									classical literature.
								</p>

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

						{/* <!-- Article 5 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800"
									alt="Modern bedroom"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>25 DEC 2025</span>
									<div className="flex gap-3">
										<span>♥ 30</span>
										<span>● 09</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									554 lite news it has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									It is a long established fact that a reader
									will be distracted by the readable content
									of a page.
								</p>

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

						{/* <!-- Article 6 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1615874694520-474822394e73?w=800"
									alt="Bedroom design"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>20 DEC 2025</span>
									<div className="flex gap-3">
										<span>♥ 25</span>
										<span>● 06</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Random text. It has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									Lorem Ipsum is simply dummy text of the
									printing and typesetting industry. Lorem
									Ipsum has been the industry standard.
								</p>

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

						{/* <!-- Article 7 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
									alt="Beach view"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>15 DEC 2025</span>
									<div className="flex gap-3">
										<span>♥ 60</span>
										<span>● 20</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Lol dal text. It has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									There are many variations of passages
									available, but the majority have suffered
									alteration in some form.
								</p>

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

						{/* <!-- Article 8 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800"
									alt="Mountain landscape"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>10 DEC 2025</span>
									<div className="flex gap-3">
										<span>♥ 45</span>
										<span>● 12</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Random text. It has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									Contrary to popular belief, Lorem Ipsum is
									not simply random text. It has roots in a
									piece of classical literature.
								</p>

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

						{/* <!-- Article 9 --> */}
						<article className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
							<div className="relative h-52 overflow-hidden sm:h-44">
								<img
									src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800"
									alt="Luxury interior"
									className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
								/>
								<div className="absolute bottom-0 left-0 flex w-full items-center justify-between bg-sky-500/80 px-3 py-2 text-xs text-white">
									<span>05 DEC 2025</span>
									<div className="flex gap-3">
										<span>♥ 32</span>
										<span>● 08</span>
									</div>
								</div>
							</div>

							<div className="p-4">
								<h3 className="mb-2 text-base font-semibold text-gray-700 transition group-hover:text-sky-500">
									Ami jabi na xt. It has Roots
								</h3>

								<p className="mb-4 text-xs leading-relaxed text-gray-400">
									The standard chunk of Lorem Ipsum used since
									the 1500s is reproduced below for those
									interested.
								</p>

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

			<Footer />
		</>
	);
}
