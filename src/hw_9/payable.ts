export interface Payable {
    pay(amount: number): string;
}

export interface Refundable {
    refund(amount: number): string;
}
