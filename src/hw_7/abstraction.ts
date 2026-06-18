export abstract class Contact {
    protected constructor(protected readonly name: string, protected readonly email: string) {
    }

    public abstract getRole(): string;

    public introduce(): string {
        return `${this.name} <${this.email}> - ${this.getRole()}`;
    }
}

export class Employee extends Contact {
    public constructor(name: string, email: string, private readonly companyName: string) {
        super(name, email);
    }

    public getRole(): string {
        return `Employee at ${this.companyName}`;
    }
}

export class Client extends Contact {
    public constructor(name: string, email: string, private readonly city: string) {
        super(name, email);
    }

    public getRole(): string {
        return `Client from ${this.city}`;
    }
}
