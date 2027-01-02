import { prisma } from "@/backends/lib/prisma";
import type { GetResponse } from "@/backends/types/Article-types";

const NUMERIC_RE = /^\d+$/;

interface ListParams {
	id?: number;
	username?: string;
	search?: string;
	limit?: string;
	offset?: string;
}

export const get = async ({
	id,
	username,
	search,
	limit,
	offset,
}: ListParams): Promise<GetResponse> => {
	// validasi limit
	if (limit !== undefined && !NUMERIC_RE.test(limit)) {
		return { success: false, status: 400, error: "invalid limit format" };
	}

	// validasi offset
	if (offset !== undefined && !NUMERIC_RE.test(offset)) {
		return { success: false, status: 400, error: "invalid offset format" };
	}

	// parse ke number (default: limit 10, offset 0)
	const take = limit !== undefined ? Number(limit) : 10;
	const skip = offset !== undefined ? Number(offset) : 0;

	// batas maksimal limit untuk cegah abuse
	const MAX_LIMIT = 100;
	if (take > MAX_LIMIT) {
		return {
			success: false,
			status: 400,
			error: `Limit cannot exceed ${MAX_LIMIT}`,
		};
	}

	const articles = await prisma.article.findMany({
		where: {
			username: username,
			...(id && { id }),
			...(search && { title: { contains: search } }),
		},

		take,
		skip,
		orderBy: { date: "desc" },
		select: {
			id: true,
			title: true,
			date: true,
			published: true,
			username: true,
			images: true,
			...(id && { content: true }), // Jika id tersedia makan content juga di tampilkan
		},
	});

	const articlesWithThumbnail = articles.map((article) => ({
		...article,
		thumbnail:
			Array.isArray(article.images) &&
			typeof article.images[0] === "string"
				? article.images[0]
				: "",
	}));

	return {
		success: true,
		status: 200,
		data: articlesWithThumbnail,
	};
};
