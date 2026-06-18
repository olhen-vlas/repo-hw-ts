import { describe, it } from 'mocha';
import path from 'path';
import { Verifier } from '@pact-foundation/pact';

describe('Provider verification: SwaggerPetstoreProvider against the real Swagger Petstore', () => {
    it('satisfies the PetstoreConsumer contract', () => {
        return new Verifier({
            provider: 'SwaggerPetstoreProvider',
            providerBaseUrl: 'https://petstore.swagger.io',
            pactUrls: [path.resolve(process.cwd(), 'pacts', 'PetstoreConsumer-SwaggerPetstoreProvider.json')]
        }).verifyProvider();
    });
});
