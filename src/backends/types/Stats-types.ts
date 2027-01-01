import { ApiResponse } from "./Api-response";
// get
interface Get {
	total_articles: number;
}
export type GetResponse = ApiResponse<Get[]>;
