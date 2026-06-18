const BASE_URL = 'https://api.thecatapi.com/v1';

export interface CatImage {
    id: string;
    url: string;
    width?: number;
    height?: number;
}

export interface CatVote {
    id: number;
    image_id: string;
    sub_id: string;
    value: number;
    image?: { id: string; url: string };
}

export interface CatFavourite {
    id: number;
    image_id: string;
    sub_id: string;
    image?: { id: string; url: string };
}

function apiKey(): string {
    const key = process.env.CAT_API_KEY;
    if (!key) {
        throw new Error('CAT_API_KEY is not set. Add it to a local .env file to run these integration tests.');
    }
    return key;
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const response = await fetch(`${BASE_URL}${path}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey()
        },
        body: body === undefined ? undefined : JSON.stringify(body)
    });

    if (!response.ok) {
        throw new Error(`${method} ${path} failed: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as T;
}

export function fetchRandomImages(limit: number): Promise<CatImage[]> {
    return request<CatImage[]>('GET', `/images/search?limit=${limit}`);
}

export function createVote(imageId: string, subId: string, value: 0 | 1 = 1): Promise<{ id: number }> {
    return request('POST', '/votes', { image_id: imageId, sub_id: subId, value });
}

export function listVotes(subId: string): Promise<CatVote[]> {
    return request<CatVote[]>('GET', `/votes?sub_id=${subId}`);
}

export function deleteVote(id: number): Promise<unknown> {
    return request('DELETE', `/votes/${id}`);
}

export function createFavourite(imageId: string, subId: string): Promise<{ id: number }> {
    return request('POST', '/favourites', { image_id: imageId, sub_id: subId });
}

export function listFavourites(subId: string): Promise<CatFavourite[]> {
    return request<CatFavourite[]>('GET', `/favourites?sub_id=${subId}`);
}

export function deleteFavourite(id: number): Promise<unknown> {
    return request('DELETE', `/favourites/${id}`);
}
