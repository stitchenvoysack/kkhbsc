// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export type ApiResult<TData = any> = {
	readonly body: TData;
	readonly ok: boolean;
	readonly status: number;
	readonly statusText: string;
	readonly url: string;
};