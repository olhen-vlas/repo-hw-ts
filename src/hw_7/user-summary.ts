import { User } from './types';

export class UserSummary {
    public readonly id: number;
    public readonly displayName: string;
    public readonly contactEmail: string;
    public readonly city: string;
    public readonly companyName: string;
    public readonly geoCoordinatesSum: number;

    public constructor(user: User) {
        this.id = user.id;
        this.displayName = `${user.name} (@${user.username})`;
        this.contactEmail = user.email.toLowerCase();
        this.city = user.address.city;
        this.companyName = user.company.name;
        this.geoCoordinatesSum = Number.parseFloat(user.address.geo.lat) + Number.parseFloat(user.address.geo.lng);
    }

    public describe(): string {
        return `${this.displayName} works at ${this.companyName}, lives in ${this.city}`;
    }
}
