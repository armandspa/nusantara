import { useEffect, useState, type ReactElement } from "react";
import type { NextPageWithLayout } from "../.././_app";
import Link from "next/link";

// components
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { ArticlesTable } from "@/components/data/ArticlesTable";
import Search from "@/components/data/Search";
import { Pagination } from "@/components/navigations/Pagination";

// icons
import { FaDatabase } from "react-icons/fa6";

const Index: NextPageWithLayout = () => {
	return (
		<>
			{/* ```html */}

			<div className="w-full overflow-hidden rounded-lg border border-slate-200 border-t-4 border-t-[#4e73df] bg-white shadow-md">
				{/* Header */}
				<div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
					<div>
						<h2 className="flex items-center gap-2 text-xl font-bold tracking-wide text-slate-800">
							<FaDatabase size={24} />
							<span>Articles List</span>
						</h2>
						<p className="mt-1 text-sm text-slate-500">
							Write, edit, and publish your articles all in one
							place.
						</p>
					</div>

					<Link
						href="/dashboard/articles/create"
						className="inline-flex items-center justify-center gap-2 rounded-md bg-[#4e73df] px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-[#2e59d9] hover:shadow-md"
					>
						<span className="text-lg leading-none">+</span>
						Add Article
					</Link>
				</div>

				{/* Search */}
				<Search />

				{/* Table */}
				<ArticlesTable />
			</div>
		</>
	);
};

Index.getLayout = (page: ReactElement) => (
	<DashboardLayout>{page}</DashboardLayout>
);

export default Index;
