import { processPayment, processRefund } from './process-payment';
import { CreditCardPayment } from './credit-card-payment';
import { DebitCardPayment } from './debit-card-payment';
import { CashPayment } from './cash-payment';
import { Payable, Refundable } from './payable';

const payments: Payable[] = [
    new CreditCardPayment('Olha', '**** 1234', 1000),
    new DebitCardPayment('Olha', '**** 5678', 200),
    new CashPayment('Olha')
];

for (const payment of payments) {
    processPayment(payment, 50);
}

const refundablePayments: Refundable[] = [
    new CreditCardPayment('Olha', '**** 1234', 1000),
    new DebitCardPayment('Olha', '**** 5678', 200)
];

for (const payment of refundablePayments) {
    processRefund(payment, 10);
}
