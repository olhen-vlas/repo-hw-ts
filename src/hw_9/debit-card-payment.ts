import { CardPayment } from './card-payment';

export class DebitCardPayment extends CardPayment {
    private balance: number;

    public constructor(ownerName: string, cardNumberMasked: string, balance: number) {
        super(ownerName, cardNumberMasked);
        this.balance = balance;
    }

    public pay(amount: number): string {
        if (amount > this.balance) {
            throw new Error(`Insufficient balance for ${this.ownerName}`);
        }
        this.balance -= amount;
        return `Debited ${this.formatAmount(amount)} from debit card ${this.cardNumberMasked}`;
    }
}
