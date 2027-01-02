import type { NextApiRequest, NextApiResponse } from "next";
import { get } from "@/backends/services/stats/get";

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse,
) {
	try {
		const session = JSON.parse(req.headers["x-user"] as string);
		console.log("Session data:", session);
		// Get articles
		if (req.method === "GET") {
			let username: string | undefined;
			let role: string | undefined;
			if (session.success === true) {
				username = session.data.username;
				role = session.data.role;
			}
			
			const response = await get({ username, role });
			console.log("Response from get function:", response);
			
			return res.status(response.status).json(response);
		}

		res.status(405).json({ error: "Method not allowed" });
	} catch (err) {
		res.status(500).json({ error: "Internal server error" });
	}
}
