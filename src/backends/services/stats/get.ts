import { GetResponse } from "@/backends/types/Stats-types";
import { prisma } from "@/backends/lib/prisma";

interface Params {
	role?: string;
	username?: string;
}

export const get = async ({ username, role }: Params): Promise<GetResponse> => {
	try {
		console.log("Getting stats for user:", username, "with role:", role);
		
		let totalArticles = 0;
		if (role !== process.env.ADMIN_ROLE) {
			totalArticles = await prisma.article.count({
				where: {
					username: username,
				},
			});
		} else {
			totalArticles = await prisma.article.count();
		}

		console.log("Total articles:", totalArticles);
		return {
			success: true,
			status: 200,
			data: [
				{
					total_articles: totalArticles,
				},
			],
		};
	} catch (err) {
		console.error(err);

		return {
			success: false,
			status: 500,
			error: "Internal server error fdg",
		};
	}
};
