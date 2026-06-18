export interface PetCategory {
    id: number;
    name: string;
}

export interface PetTag {
    id: number;
    name: string;
}

export interface Pet {
    id: number;
    category?: PetCategory;
    name?: string;
    photoUrls?: string[];
    tags?: PetTag[];
    status: string;
}

export async function findAvailablePets(baseUrl: string): Promise<Pet[]> {
    const response = await fetch(`${baseUrl}/v2/pet/findByStatus?status=available`);

    if (!response.ok) {
        throw new Error(`GET /v2/pet/findByStatus failed: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as Pet[];
}
