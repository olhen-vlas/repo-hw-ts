import { describe, it } from 'mocha';
import { expect } from 'chai';
import path from 'path';
import { PactV3, MatchersV3 } from '@pact-foundation/pact';
import { findAvailablePets } from './petstore-client';

const { eachLike, integer } = MatchersV3;

const provider = new PactV3({
    consumer: 'PetstoreConsumer',
    provider: 'SwaggerPetstoreProvider',
    dir: path.resolve(process.cwd(), 'pacts')
});

describe('Consumer contract: GET /v2/pet/findByStatus?status=available', () => {
    // The provider is a public, shared sandbox seeded by countless other tutorials/fuzz tests,
    // so optional pet fields (category, name, tags, photoUrls) are not reliably present on
    // every record. The contract only locks down what this consumer actually depends on:
    // a numeric id and the status it filtered by.
    it('returns a list of available pets', () => {
        provider
            .given('there is at least one available pet')
            .uponReceiving('a request for available pets')
            .withRequest({
                method: 'GET',
                path: '/v2/pet/findByStatus',
                query: { status: 'available' }
            })
            .willRespondWith({
                status: 200,
                headers: { 'Content-Type': 'application/json' },
                body: eachLike({
                    id: integer(1),
                    status: 'available'
                })
            });

        return provider.executeTest(async (mockServer) => {
            const pets = await findAvailablePets(mockServer.url);

            expect(pets.length).to.be.greaterThan(0);
            for (const pet of pets) {
                expect(pet.status).to.equal('available');
                expect(pet.id).to.be.a('number');
            }
        });
    });
});
