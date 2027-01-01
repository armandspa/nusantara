export const Footer = () => {
	return (
		<>
			<footer className="border-t border-gray-100 bg-white">
				{/* <!-- Main Footer --> */}
				<div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
						{/* <!-- About --> */}
						<div>
							<p className="mt-5 text-sm leading-7 text-gray-500">
								Sharing the latest news, stories, and
								information to keep you updated with everything
								happening around the world.
							</p>

							{/* <!-- Social Media --> */}
							<div className="mt-6 flex gap-3">
								<a
									href="#"
									className="flex h-9 w-9 items-center justify-center rounded bg-gray-100 text-sm font-bold text-gray-500 transition hover:bg-sky-500 hover:text-white"
								>
									f
								</a>

								<a
									href="#"
									className="flex h-9 w-9 items-center justify-center rounded bg-gray-100 text-sm font-bold text-gray-500 transition hover:bg-sky-500 hover:text-white"
								>
									X
								</a>

								<a
									href="#"
									className="flex h-9 w-9 items-center justify-center rounded bg-gray-100 text-sm font-bold text-gray-500 transition hover:bg-sky-500 hover:text-white"
								>
									in
								</a>

								<a
									href="#"
									className="flex h-9 w-9 items-center justify-center rounded bg-gray-100 text-sm font-bold text-gray-500 transition hover:bg-sky-500 hover:text-white"
								>
									◎
								</a>
							</div>
						</div>

						{/* <!-- Quick Links --> */}
						<div>
							<h3 className="mb-5 text-base font-bold text-gray-800">
								Quick Links
							</h3>

							<ul className="space-y-3 text-sm text-gray-500">
								<li></li>

								<li>
									<a
										href="/articles"
										className="transition hover:text-sky-500"
									>
										Articles
									</a>
								</li>

								<li>
									<a
										href="/about"
										className="transition hover:text-sky-500"
									>
										About Us
									</a>
								</li>

								<li>
									<a
										href="/contact"
										className="transition hover:text-sky-500"
									>
										Contact
									</a>
								</li>
							</ul>
						</div>

						{/* <!-- Categories --> */}
						<div>
							<h3 className="mb-5 text-base font-bold text-gray-800">
								Categories
							</h3>

							<ul className="space-y-3 text-sm text-gray-500">
								<li>
									<a
										href="#"
										className="transition hover:text-sky-500"
									>
										Technology
									</a>
								</li>

								<li>
									<a
										href="#"
										className="transition hover:text-sky-500"
									>
										Lifestyle
									</a>
								</li>

								<li>
									<a
										href="#"
										className="transition hover:text-sky-500"
									>
										Education
									</a>
								</li>

								<li>
									<a
										href="#"
										className="transition hover:text-sky-500"
									>
										Business
									</a>
								</li>
							</ul>
						</div>

						{/* <!-- Contact --> */}
						<div>
							<h3 className="mb-5 text-base font-bold text-gray-800">
								Contact Us
							</h3>

							<ul className="space-y-4 text-sm text-gray-500">
								<li className="flex items-start gap-3">
									<span className="mt-0.5 text-sky-500">
										✉
									</span>
									<span>info@example.com</span>
								</li>

								<li className="flex items-start gap-3">
									<span className="mt-0.5 text-sky-500">
										☎
									</span>
									<span>+62 812 3456 7890</span>
								</li>

								<li className="flex items-start gap-3">
									<span className="mt-0.5 text-sky-500">
										⌖
									</span>
									<span>Yogyakarta, Indonesia</span>
								</li>
							</ul>
						</div>
					</div>
				</div>

				{/* <!-- Bottom Footer --> */}
				<div className="border-t border-gray-100 bg-gray-50">
					<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:px-6 md:flex-row lg:px-8">
						<p className="text-xs text-gray-400">
							© 2027{" "}
							<span className="font-semibold text-sky-500">
								OURNEWS
							</span>
							. All Rights Reserved.
						</p>

						<div className="flex flex-wrap justify-center gap-5 text-xs text-gray-400">
							<a
								href="/privacy-policy"
								className="transition hover:text-sky-500"
							>
								Privacy Policy
							</a>

							<a
								href="/terms"
								className="transition hover:text-sky-500"
							>
								Terms & Conditions
							</a>
						</div>
					</div>
				</div>
			</footer>
		</>
	);
};
