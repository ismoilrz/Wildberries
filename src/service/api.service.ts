export const URL: string = "https://699437ebfade7a9ec0f4a836.mockapi.io";

export async function apiGet<T>(endpoint: string): Promise<T> {
    const res = await fetch(`${URL}/${endpoint}`);

    if (!res.ok) {
        throw new Error("Api xatosi: " + res.status);
    }

    return res.json() as Promise<T>;
}