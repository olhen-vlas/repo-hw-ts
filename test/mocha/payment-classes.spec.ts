import { describe, it } from 'mocha';
import { expect } from 'chai';
import { CreditCardPayment } from '../../src/hw_9/credit-card-payment';
import { DebitCardPayment } from '../../src/hw_9/debit-card-payment';
import { CashPayment } from '../../src/hw_9/cash-payment';

describe('CreditCardPayment', () => {
    it('charges the card and returns a confirmation message', () => {
        const payment = new CreditCardPayment('Olha', '**** 1234', 100);

        const result = payment.pay(40);

        expect(result).to.equal('Charged $40.00 to credit card **** 1234');
    });

    it('throws when the amount exceeds the credit limit', () => {
        const payment = new CreditCardPayment('Olha', '**** 1234', 30);

        expect(() => payment.pay(31)).to.throw('Credit limit exceeded for Olha');
    });

    it('reduces the available limit after a successful payment', () => {
        const payment = new CreditCardPayment('Olha', '**** 1234', 50);

        payment.pay(50);

        expect(() => payment.pay(1)).to.throw();
    });

    it('refunds to the same card', () => {
        const payment = new CreditCardPayment('Olha', '**** 1234', 100);

        const result = payment.refund(20);

        expect(result).to.equal('Refunded $20.00 to card **** 1234');
    });
});

describe('DebitCardPayment', () => {
    it('debits the card and returns a confirmation message', () => {
        const payment = new DebitCardPayment('Olha', '**** 5678', 100);

        const result = payment.pay(30);

        expect(result).to.equal('Debited $30.00 from debit card **** 5678');
    });

    it('throws when the amount exceeds the balance', () => {
        const payment = new DebitCardPayment('Olha', '**** 5678', 20);

        expect(() => payment.pay(21)).to.throw('Insufficient balance for Olha');
    });

    it('refunds to the same card', () => {
        const payment = new DebitCardPayment('Olha', '**** 5678', 100);

        const result = payment.refund(15);

        expect(result).to.equal('Refunded $15.00 to card **** 5678');
    });
});

describe('CashPayment', () => {
    it('returns a confirmation message regardless of amount', () => {
        const payment = new CashPayment('Olha');

        const result = payment.pay(1000);

        expect(result).to.equal('Olha paid $1000.00 in cash');
    });
});
