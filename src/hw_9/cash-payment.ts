import { PaymentMethod } from './payment-method';

export class CashPayment extends PaymentMethod {
    public constructor(ownerName: string) {
        super(ownerName);
    }

    public pay(amount: number): string {
        return `${this.ownerName} paid ${this.formatAmount(amount)} in cash`;
    }
}
