export default function view() {
	return (
		<>
			<main className="min-h-screen bg-gray-50 py-10">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					{/* <!-- Breadcrumb --> */}
					<nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-400">
						{/* <a href="/" className="transition hover:text-sky-500">Home</a> */}
						<span>/</span>
						<a
							href="/articles"
							className="transition hover:text-sky-500"
						>
							Articles
						</a>
						<span>/</span>
						<span className="text-gray-700">Detail Article</span>
					</nav>

					{/* <!-- Main Layout --> */}
					<div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
						{/* <!-- Article Content --> */}
						<article className="min-w-0 overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm lg:col-span-8">
							{/* <!-- Featured Image --> */}
							<div className="relative h-64 overflow-hidden sm:h-96">
								<img
									src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400"
									alt="Featured article"
									className="h-full w-full object-cover"
								/>

								<span className="absolute left-5 top-5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
									Technology
								</span>
							</div>

							{/* <!-- Article Body --> */}
							<div className="p-5 sm:p-8 lg:p-10">
								{/* <!-- Meta --> */}
								<div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gray-400">
									<span className="flex items-center gap-2">
										<span className="text-sky-500">●</span>
										January 01, 2027
									</span>

									<span className="flex items-center gap-2">
										<span className="text-sky-500">●</span>
										By Admin
									</span>

									<span className="flex items-center gap-2">
										<span className="text-sky-500">●</span>
										125 Views
									</span>
								</div>

								{/* <!-- Title --> */}
								<h1 className="mb-5 text-2xl font-bold leading-tight text-gray-800 sm:text-3xl lg:text-4xl">
									Exploring the Beauty of Nature and Modern
									Technology
								</h1>

								{/* <!-- Short Description --> */}
								<p className="mb-8 border-l-4 border-sky-500 pl-4 text-base leading-relaxed text-gray-500">
									Discover how technology and nature can work
									together to create a better and more
									sustainable future for the next generation.
								</p>
								{/* 
          <!-- Article Content --> */}
								<div className="space-y-5 text-sm leading-8 text-gray-600 sm:text-base">
									<p>
										Lorem ipsum dolor sit amet, consectetur
										adipiscing elit. Sed do eiusmod tempor
										incididunt ut labore et dolore magna
										aliqua. Ut enim ad minim veniam, quis
										nostrud exercitation ullamco laboris
										nisi ut aliquip ex ea commodo consequat.
									</p>

									<h2 className="pt-3 text-xl font-bold text-gray-800 sm:text-2xl">
										The Importance of Technology
									</h2>

									<p>
										Technology has become an important part
										of our daily lives. It helps people
										communicate, work, learn, and discover
										new opportunities. With the development
										of modern technology, many things that
										were once difficult have become easier.
									</p>

									<p>
										However, technology should also be used
										wisely. We need to understand how to
										balance technological development with
										environmental preservation.
									</p>

									{/* <!-- Content Image --> */}
									<figure className="my-8">
										<img
											src="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200"
											alt="Nature landscape"
											className="max-h-[450px] w-full rounded-lg object-cover"
										/>

										<figcaption className="mt-3 text-center text-xs text-gray-400">
											Nature provides inspiration for a
											better future.
										</figcaption>
									</figure>

									<h2 className="pt-3 text-xl font-bold text-gray-800 sm:text-2xl">
										Conclusion
									</h2>

									<p>
										In conclusion, technology and nature
										should not be viewed as opposing forces.
										Instead, they can complement each other
										when developed and managed responsibly.
									</p>

									<p>
										By understanding the importance of both,
										we can create a better environment and
										improve the quality of life for future
										generations.
									</p>
								</div>

								{/* <!-- Tags --> */}
								<div className="mt-10 border-t border-gray-100 pt-6">
									<div className="flex flex-wrap items-center gap-2">
										<span className="mr-2 text-sm font-semibold text-gray-700">
											Tags:
										</span>

										<a
											href="#"
											className="rounded bg-gray-100 px-3 py-1.5 text-xs text-gray-500 transition hover:bg-sky-500 hover:text-white"
										>
											Technology
										</a>

										<a
											href="#"
											className="rounded bg-gray-100 px-3 py-1.5 text-xs text-gray-500 transition hover:bg-sky-500 hover:text-white"
										>
											Nature
										</a>

										<a
											href="#"
											className="rounded bg-gray-100 px-3 py-1.5 text-xs text-gray-500 transition hover:bg-sky-500 hover:text-white"
										>
											Environment
										</a>
									</div>
								</div>

								{/* <!-- Share --> */}
								<div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
									<span className="text-sm font-semibold text-gray-700">
										Share this article:
									</span>

									<div className="flex gap-2">
										<a
											href="#"
											className="flex h-9 w-9 items-center justify-center rounded bg-blue-600 text-sm font-bold text-white hover:opacity-80"
										>
											f
										</a>

										<a
											href="#"
											className="flex h-9 w-9 items-center justify-center rounded bg-sky-500 text-sm font-bold text-white hover:opacity-80"
										>
											X
										</a>

										<a
											href="#"
											className="flex h-9 w-9 items-center justify-center rounded bg-green-500 text-sm font-bold text-white hover:opacity-80"
										>
											W
										</a>
									</div>
								</div>

								{/* <!-- Author --> */}
								<div className="mt-8 flex flex-col gap-4 rounded-lg bg-gray-50 p-5 sm:flex-row sm:items-center">
									<img
										src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
										alt="Author"
										className="h-16 w-16 rounded-full object-cover"
									/>

									<div>
										<h3 className="font-bold text-gray-800">
											Admin
										</h3>
										<p className="mt-1 text-sm leading-relaxed text-gray-500">
											Article author and content
											contributor. Sharing information and
											knowledge with readers.
										</p>
									</div>
								</div>
							</div>
						</article>

						{/* <!-- Sidebar --> */}
						<aside className="space-y-6 lg:col-span-4">
							{/* <!-- Search --> */}
							<div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
								<h3 className="mb-4 border-b border-gray-100 pb-3 font-bold text-gray-800">
									Search Articles
								</h3>

								<form action="#" className="flex">
									<input
										type="search"
										placeholder="Search..."
										className="min-w-0 flex-1 rounded-l border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-sky-500"
									/>

									<button
										type="submit"
										className="rounded-r bg-sky-500 px-4 text-sm font-semibold text-white hover:bg-sky-600"
									>
										Search
									</button>
								</form>
							</div>

							{/* <!-- Categories --> */}
							<div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
								<h3 className="mb-4 border-b border-gray-100 pb-3 font-bold text-gray-800">
									Categories
								</h3>

								<ul className="space-y-3 text-sm text-gray-500">
									<li>
										<a
											href="#"
											className="flex justify-between transition hover:text-sky-500"
										>
											Technology <span>(12)</span>
										</a>
									</li>

									<li>
										<a
											href="#"
											className="flex justify-between transition hover:text-sky-500"
										>
											Lifestyle <span>(08)</span>
										</a>
									</li>

									<li>
										<a
											href="#"
											className="flex justify-between transition hover:text-sky-500"
										>
											Education <span>(15)</span>
										</a>
									</li>

									<li>
										<a
											href="#"
											className="flex justify-between transition hover:text-sky-500"
										>
											Business <span>(06)</span>
										</a>
									</li>

									<li>
										<a
											href="#"
											className="flex justify-between transition hover:text-sky-500"
										>
											News <span>(20)</span>
										</a>
									</li>
								</ul>
							</div>

							{/* <!-- Recent Articles --> */}
							<div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
								<h3 className="mb-5 border-b border-gray-100 pb-3 font-bold text-gray-800">
									Recent Articles
								</h3>

								<div className="space-y-5">
									<a href="#" className="group flex gap-3">
										<img
											src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=300"
											alt="Article"
											className="h-20 w-24 shrink-0 rounded object-cover"
										/>

										<div>
											<h4 className="text-sm font-semibold leading-snug text-gray-700 transition group-hover:text-sky-500">
												Exploring Modern Interior Design
											</h4>
											<span className="mt-2 block text-xs text-gray-400">
												January 01, 2027
											</span>
										</div>
									</a>

									<a href="#" className="group flex gap-3">
										<img
											src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300"
											alt="Article"
											className="h-20 w-24 shrink-0 rounded object-cover"
										/>

										<div>
											<h4 className="text-sm font-semibold leading-snug text-gray-700 transition group-hover:text-sky-500">
												Beautiful Beaches Around the
												World
											</h4>
											<span className="mt-2 block text-xs text-gray-400">
												December 28, 2026
											</span>
										</div>
									</a>

									<a href="#" className="group flex gap-3">
										<img
											src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=300"
											alt="Article"
											className="h-20 w-24 shrink-0 rounded object-cover"
										/>

										<div>
											<h4 className="text-sm font-semibold leading-snug text-gray-700 transition group-hover:text-sky-500">
												The Beauty of Mountain
												Landscapes
											</h4>
											<span className="mt-2 block text-xs text-gray-400">
												December 25, 2026
											</span>
										</div>
									</a>
								</div>
							</div>
						</aside>
					</div>

					{/* <!-- Related Articles --> */}
					<section className="mt-14">
						<div className="mb-6 flex items-center justify-between">
							<h2 className="text-xl font-bold text-gray-800">
								Related Articles
							</h2>

							<a
								href="/articles"
								className="text-sm font-medium text-sky-500 hover:text-sky-600"
							>
								View All →
							</a>
						</div>

						<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
							<a
								href="#"
								className="group overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
							>
								<img
									src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
									alt="Related article"
									className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
								/>

								<div className="p-5">
									<span className="text-xs font-semibold uppercase text-sky-500">
										Lifestyle
									</span>

									<h3 className="mt-2 font-bold text-gray-800 transition group-hover:text-sky-500">
										Modern Living Room Inspiration
									</h3>

									<p className="mt-2 text-sm text-gray-400">
										Discover more inspiration for your
										modern lifestyle...
									</p>
								</div>
							</a>

							<a
								href="#"
								className="group overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
							>
								<img
									src="https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600"
									alt="Related article"
									className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
								/>

								<div className="p-5">
									<span className="text-xs font-semibold uppercase text-sky-500">
										Nature
									</span>

									<h3 className="mt-2 font-bold text-gray-800 transition group-hover:text-sky-500">
										Exploring the Natural World
									</h3>

									<p className="mt-2 text-sm text-gray-400">
										Learn about the beauty of nature around
										us...
									</p>
								</div>
							</a>

							<a
								href="#"
								className="group overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
							>
								<img
									src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600"
									alt="Related article"
									className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
								/>

								<div className="p-5">
									<span className="text-xs font-semibold uppercase text-sky-500">
										Travel
									</span>

									<h3 className="mt-2 font-bold text-gray-800 transition group-hover:text-sky-500">
										Amazing Places to Visit
									</h3>

									<p className="mt-2 text-sm text-gray-400">
										Discover beautiful destinations around
										the world...
									</p>
								</div>
							</a>
						</div>
					</section>
				</div>
			</main>
		</>
	);
}
