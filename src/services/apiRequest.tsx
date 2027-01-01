// For Example Edit :
// const result = await apiRequest({
//     endpoint: "/api/users?id=1",
//     method: "PATCH",
//     token,
//     body: {
//         name: "adipati suryanegara",
//         email: "adipati@example.com",
//     },
// });

interface ApiRequest {
	endpoint: string;
	method: "GET" | "POST" | "PATCH" | "DELETE";
	body?: object;
}

export async function apiRequest({ endpoint, method, body }: ApiRequest) {
	const token = localStorage.getItem("token");
	console.log(body, "iii");
	const response = await fetch(endpoint, {
		method,
		headers: {
			Authorization: `${token}`,
			"Content-Type": "application/json",
		},
		...(body && { body: JSON.stringify(body) }),
	});

	const result = await response.json();
	if (!response.ok) {
		console.log(result)
		throw new Error(result.data || "Request failed");
	}

	return result;
}
