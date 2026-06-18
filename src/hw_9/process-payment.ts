import { Payable, Refundable } from './payable';

export function processPayment(payment: Payable, amount: number): void {
    console.log(payment.pay(amount));
}

export function processRefund(payment: Refundable, amount: number): void {
    console.log(payment.refund(amount));
}
