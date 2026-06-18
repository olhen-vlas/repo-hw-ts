import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { expect as chaiExpect } from 'chai';
import { processPayment, processRefund } from '../../src/hw_9/process-payment';
import { CreditCardPayment } from '../../src/hw_9/credit-card-payment';
import { DebitCardPayment } from '../../src/hw_9/debit-card-payment';

describe('processPayment', () => {
    let logSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    });

    afterEach(() => {
        logSpy.mockRestore();
    });

    it('logs the message returned by the payment object (vitest assertion)', () => {
        const payment = new CreditCardPayment('Olha', '**** 1234', 100);

        processPayment(payment, 40);

        expect(logSpy).toHaveBeenCalledWith('Charged $40.00 to credit card **** 1234');
    });

    it('logs the message returned by the payment object (chai assertion)', () => {
        const payment = new DebitCardPayment('Olha', '**** 5678', 100);

        processPayment(payment, 30);

        chaiExpect(logSpy.mock.calls[0][0]).to.equal('Debited $30.00 from debit card **** 5678');
    });

    it('mutates the passed payment object: exhausting the limit makes further payments throw', () => {
        const payment = new CreditCardPayment('Olha', '**** 1234', 50);

        processPayment(payment, 50);

        chaiExpect(() => processPayment(payment, 1)).to.throw('Credit limit exceeded for Olha');
    });
});

describe('processRefund', () => {
    let logSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    });

    afterEach(() => {
        logSpy.mockRestore();
    });

    it('logs the refund message produced by the passed object (vitest assertion)', () => {
        const payment = new CreditCardPayment('Olha', '**** 1234', 100);

        processRefund(payment, 25);

        expect(logSpy).toHaveBeenCalledWith('Refunded $25.00 to card **** 1234');
    });

    it('logs the refund message produced by the passed object (chai assertion)', () => {
        const payment = new DebitCardPayment('Olha', '**** 5678', 100);

        processRefund(payment, 15);

        chaiExpect(logSpy.mock.calls[0][0]).to.equal('Refunded $15.00 to card **** 5678');
    });
});
