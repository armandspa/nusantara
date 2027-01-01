import type { NextApiRequest, NextApiResponse } from "next";
import { get } from "@/backends/services/stats/get";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		const session = JSON.parse(req.headers["x-user"] as string);

		// Get articles
		if (req.method === "GET") {
			if (!session.success) {
				return res.status(401).json({ error: session.error });
			}

			console.log("Session user:", session);
			const { username, role } = session.data;

			const response = await get({ username, role });
			return res.status(response.status).json(response);
		}

		res.status(405).json({ error: "Method not allowed" });
	} catch (err) {
		res.status(500).json({ error: "Internal server error" });
	}
}
