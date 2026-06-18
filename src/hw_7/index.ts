import { fetchUser } from './api';
import { UserSummary } from './user-summary';
import { Employee, Client } from './abstraction';

async function main(): Promise<void> {
    const user = await fetchUser(1);
    const summary = new UserSummary(user);

    console.log('Raw user name:', user.name);
    console.log('Summary:', summary.describe());
    console.log('Geo coordinates sum:', summary.geoCoordinatesSum);

    const employee = new Employee(user.name, user.email, summary.companyName);
    const client = new Client(user.name, user.email, summary.city);

    console.log(employee.introduce());
    console.log(client.introduce());
}

main().catch((error: unknown) => {
    console.error(error);
});
