import { CardPayment } from './card-payment';

export class CreditCardPayment extends CardPayment {
    private creditLimit: number;

    public constructor(ownerName: string, cardNumberMasked: string, creditLimit: number) {
        super(ownerName, cardNumberMasked);
        this.creditLimit = creditLimit;
    }

    public pay(amount: number): string {
        if (amount > this.creditLimit) {
            throw new Error(`Credit limit exceeded for ${this.ownerName}`);
        }
        this.creditLimit -= amount;
        return `Charged ${this.formatAmount(amount)} to credit card ${this.cardNumberMasked}`;
    }
}
