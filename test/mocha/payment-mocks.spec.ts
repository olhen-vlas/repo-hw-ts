import { describe, it, afterEach } from 'mocha';
import { expect } from 'chai';
import sinon from 'sinon';
import { processPayment, processRefund } from '../../src/hw_9/process-payment';
import { CreditCardPayment } from '../../src/hw_9/credit-card-payment';
import { Payable, Refundable } from '../../src/hw_9/payable';

describe('processPayment with mocked dependencies', () => {
    afterEach(() => {
        sinon.restore();
    });

    it('calls pay() on a mocked Payable object with the given amount', () => {
        const payment: Payable = { pay: sinon.stub().returns('mocked-pay-result') };

        processPayment(payment, 100);

        expect((payment.pay as sinon.SinonStub).calledOnceWithExactly(100)).to.be.true;
    });

    it('logs whatever the mocked pay() method returns', () => {
        const logStub = sinon.stub(console, 'log');
        const payment: Payable = { pay: sinon.stub().returns('mocked-pay-result') };

        processPayment(payment, 100);

        sinon.assert.calledWith(logStub, 'mocked-pay-result');
    });

    it('replaces a method on a real object instance with a stub and observes the call', () => {
        const realPayment = new CreditCardPayment('Olha', '**** 1234', 500);
        const payStub = sinon.stub(realPayment, 'pay').returns('STUBBED-RESULT');
        const logStub = sinon.stub(console, 'log');

        processPayment(realPayment, 42);

        sinon.assert.calledWith(payStub, 42);
        expect(logStub.calledWith('STUBBED-RESULT')).to.be.true;
    });
});

describe('processRefund with mocked dependencies', () => {
    afterEach(() => {
        sinon.restore();
    });

    it('calls refund() on a mocked Refundable object with the given amount', () => {
        const payment: Refundable = { refund: sinon.stub().returns('mocked-refund-result') };

        processRefund(payment, 15);

        expect((payment.refund as sinon.SinonStub).calledOnceWithExactly(15)).to.be.true;
    });

    it('logs whatever the mocked refund() method returns', () => {
        const logStub = sinon.stub(console, 'log');
        const payment: Refundable = { refund: sinon.stub().returns('mocked-refund-result') };

        processRefund(payment, 15);

        sinon.assert.calledWith(logStub, 'mocked-refund-result');
    });

    it('replaces a method on a real object instance with a stub and observes the call', () => {
        const realPayment = new CreditCardPayment('Olha', '**** 1234', 500);
        const refundStub = sinon.stub(realPayment, 'refund').returns('STUBBED-REFUND');
        const logStub = sinon.stub(console, 'log');

        processRefund(realPayment, 99);

        sinon.assert.calledWith(refundStub, 99);
        expect(logStub.calledWith('STUBBED-REFUND')).to.be.true;
    });
});
