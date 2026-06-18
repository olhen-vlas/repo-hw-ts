import { User } from './types';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export async function fetchUser(id: number): Promise<User> {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch user ${id}: ${response.status} ${response.statusText}`);
    }
    return (await response.json()) as User;
}
