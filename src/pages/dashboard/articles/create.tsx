import { ReactElement } from "react";
import type { NextPageWithLayout } from "../../_app";
import dynamic from "next/dynamic";

// components
import Flash from "@/components/ui/Flash";
const Editor = dynamic(() => import("@/components/editor/lexical/Editor"), {
	ssr: false,
	loading: () => <p>Memuat editor...</p>,
});
import DashboardLayout from "@/components/layouts/DashboardLayout";

// hooks
import { useFlash } from "@/hooks/useFlash";
import { useArticle } from "@/hooks/useArticle";

// icons
import { FaPenToSquare } from "react-icons/fa6";

// services

import { apiRequest } from "@/services/apiRequest";

const Create: NextPageWithLayout = () => {
	const { message, status, setMessage, setStatus } = useFlash();
	const { title, content, loading, setTitle, setContent, setLoading } =
		useArticle();

	return (
		<>
			{/* Flash */}
			<Flash message={message} status={status} />

			{/* Main */}
			<div className="min-h-screen w-full rounded-lg border border-slate-200 border-t-4 border-t-[#4e73df] bg-white p-6 shadow-sm sm:p-8">
				{/* Header */}
				<div className="mb-8 flex items-center gap-4 border-b border-slate-200 pb-6">
					{/* Title */}
					<div>
						<div>
							<h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-slate-800">
								<FaPenToSquare size={25} />
								<span>Writing Place</span>
							</h2>
						</div>

						<p className="mt-1 text-sm text-slate-500">
							Create and publish an article to your website.
						</p>
					</div>
				</div>

				{/* form */}
				<form
					className="space-y-6"
					onSubmit={async (e) => {
						e.preventDefault();
						setMessage("");
						setLoading(true);
						try {
							const { result } = await apiRequest({
								endpoint: "/api/articles/",
								method: "POST",

								body: {
									title: title,
									content: content,
								},
							});

							setStatus(true);
							setMessage("Successfully created");
						} catch (err) {
							if (err instanceof Error) {
								console.log(err.message);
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
							<Editor
								onChange={(content, images) => {
									setContent(content);
								}}
							/>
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
									<span>Publishing...</span>
								</>
							) : (
								<span>Publish</span>
							)}
						</button>
					</div>
				</form>
			</div>
		</>
	);
};

Create.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Create;
