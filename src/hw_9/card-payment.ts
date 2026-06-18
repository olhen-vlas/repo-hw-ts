import { PaymentMethod } from './payment-method';
import { Refundable } from './payable';

export abstract class CardPayment extends PaymentMethod implements Refundable {
    protected constructor(ownerName: string, protected readonly cardNumberMasked: string) {
        super(ownerName);
    }

    public refund(amount: number): string {
        return `Refunded ${this.formatAmount(amount)} to card ${this.cardNumberMasked}`;
    }
}
