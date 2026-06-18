import { Payable } from './payable';

export abstract class PaymentMethod implements Payable {
    protected constructor(protected readonly ownerName: string) {
    }

    public abstract pay(amount: number): string;

    protected formatAmount(amount: number): string {
        return `$${amount.toFixed(2)}`;
    }
}
