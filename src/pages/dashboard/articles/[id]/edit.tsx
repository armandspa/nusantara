import { ReactElement, useEffect, useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import type { NextPageWithLayout } from "../../../_app";
import DashboardLayout from "@/components/layouts/DashboardLayout";

const Editor = dynamic(() => import("@/components/editor/lexical/Editor"), {
	ssr: false,
	loading: () => <p>Memuat editor...</p>,
});

// icons
import { FaPenToSquare } from "react-icons/fa6";

// services
// import { submitArticle } from "@/services/submitArticle";
import { apiRequest } from "@/services/apiRequest";

// components
import Flash from "@/components/ui/Flash";

// hooks
import { useFlash } from "@/hooks/useFlash";
import { useArticle } from "@/hooks/useArticle";

const Edit: NextPageWithLayout = () => {
	const { message, status, setMessage, setStatus } = useFlash();
	// const [title, setTitle] = useState("");
	// const [content, setContent] = useState("");
	// const [images, setImages] = useState<string[]>([]);
	// const [flash, setFlash] = useState("");
	// const [loading, setLoading] = useState(false);
	// const [status, setStatus] = useState(false);
	const [initialContent, setInitialContent] = useState("");
	const [articleLoaded, setArticleLoaded] = useState(false);
	const { title, content, loading, setTitle, setContent, setLoading } =
		useArticle();

	const router = useRouter();
	console.log(content,'ini content')

	const { id } = router.query;

	useEffect(() => {
		if (!router.isReady || !id) return;

		async function main() {
			try {
				const response = await fetch(`/api/articles?id=${id}`);
				const article = await response.json();

				if (!response.ok) {
					throw new Error("Failed fetch article");
				}
				console.log(article)
				const data = article.data[0];

				setTitle(data.title);
				setInitialContent(data.content);
				setContent(data.content);
				setArticleLoaded(true);
			} catch (err) {
				console.error(err);
			}
		}

		main();
	}, [router, router.isReady, id, setContent, setTitle]);

	return (
		<>
			{/* Flash */}
			<Flash message={message} status={status} />

			<div className="min-h-screen w-full rounded-lg border border-slate-200 border-t-4 border-t-[#4e73df] bg-white p-6 shadow-sm sm:p-8">
				{/* Header */}
				<div className="mb-8 border-b border-slate-200 pb-5">
					<h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-slate-800">
						<FaPenToSquare size={25} />
						<span>Editing Place</span>
					</h2>

					<p className="mt-1 text-sm text-slate-500">
						Edit and publish an Article
					</p>
				</div>

				<form
					className="space-y-6"
					onSubmit={async (e) => {
						e.preventDefault();
						setMessage("");
						setLoading(true);
						try {
							const result = await apiRequest({
								endpoint: "/api/articles?id=" + id,
								method: "PATCH",

								body: {
									title: title,
									content: content,
								},
							});
							setStatus(true);
							setMessage("Successfully changed");
						} catch (err) {
							if (err instanceof Error) {
								setStatus(false);
								setMessage(err.message);
								return;
							}

							setStatus(false);
							return setMessage("Failed to be created");
						}
					}}
				>
					{/* Title */}
					<div>
						<label
							htmlFor="title"
							className="mb-2 block text-sm font-bold text-slate-700"
						>
							Title
						</label>

						<input
							type="text"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="Enter Article Title"
							className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#bac8f3] focus:ring-2 focus:ring-[#4e73df]/20"
						/>
					</div>

					{/* Content */}
					<div>
						<label
							htmlFor="content"
							className="mb-2 block text-sm font-bold text-slate-700"
						>
							Content
						</label>

						<div className="overflow-hidden rounded-md border border-slate-200">
							{articleLoaded && (
								<Editor
									initialContent={initialContent}
									onChange={(content, images) => {
										setContent(content);
									}}
								/>
							)}
						</div>
					</div>

					{/* Submit */}
					<div className="flex justify-end  pt-6">
						<button
							type="submit"
							disabled={loading}
							className="flex items-center justify-center gap-2 rounded-md bg-[#4e73df] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2e59d9] hover:shadow-md  disabled:opacity-60"
						>
							{loading ? (
								<>
									<span className="size-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
									<span>Edit...</span>
								</>
							) : (
								<span>Edit</span>
							)}
						</button>
					</div>
				</form>
			</div>
		</>
	);
};

Edit.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Edit;
