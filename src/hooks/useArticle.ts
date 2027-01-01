import { useState } from "react";

export const useArticle = () => {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [loading, setLoading] = useState(false);
	return { title, setTitle, content, setContent, loading, setLoading };
};
