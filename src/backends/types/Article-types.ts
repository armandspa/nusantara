// src/types/api.ts
import { ApiResponse } from "./Api-response";

interface Add {
	id: number;
	title: string;
	content: string;
	date: Date;
	published: boolean;
	username: string;
}

interface Get {
	id: number;
	title: string;
	date: Date;
	published: boolean;
	username: string;
	content?: string;
	thumbnail?: string;
}

interface Update {
	id: number;
	title: string;
	content: string;
	date: Date;
	published: boolean;
	username: string;
}

interface Delete {
	id: number;
	title: string;
	username: string;
}

export type DeleteResponse = ApiResponse<Delete>;
export type AddResponse = ApiResponse<Add>;
export type GetResponse = ApiResponse<Get[]>;
export type UpdateResponse = ApiResponse<Update>;
