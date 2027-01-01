import { GetResponse } from "@/backends/types/Stats-types";
import { prisma } from "@/backends/lib/prisma";

interface Params {
	role?: string;
	username?: string;
}

export const get = async ({
	username,
	role,
}: Params): Promise<GetResponse> => {
	try {
        
        let count = 0;
        if (role !== process.env.ADMIN_ROLE) {

            count = await prisma.article.count({
                where: {
                    username: username,
    
                },
            });
        } else {
            count = await prisma.article.count();
        }


        console.log("Total articles:", count);
		return {
			success: true,
			status: 200,
			data: [
				{
					total_articles: count,
				},
			],
		};
	} catch (err) {
		console.error(err);

		return {
			success: false,
			status: 500,
			error: "Internal server error",
		};
	}
};
