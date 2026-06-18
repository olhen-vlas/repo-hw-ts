import { describe, it, before, after } from 'mocha';
import { expect } from 'chai';
import {
    fetchRandomImages,
    createVote,
    listVotes,
    deleteVote,
    createFavourite,
    listFavourites,
    deleteFavourite,
    CatImage
} from './cat-api-client';

function uniqueSubId(): string {
    return `hw13-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

describe('TheCatAPI integration: images <-> votes <-> favourites', () => {
    let subId: string;
    let images: CatImage[];
    const createdVoteIds: number[] = [];
    const createdFavouriteIds: number[] = [];

    before(async () => {
        subId = uniqueSubId();
        images = await fetchRandomImages(2);
    });

    after(async () => {
        await Promise.all(createdVoteIds.map((id) => deleteVote(id)));
        await Promise.all(createdFavouriteIds.map((id) => deleteFavourite(id)));
    });

    it('fetches at least two distinct images to use as test fixtures', () => {
        expect(images).to.have.length.greaterThanOrEqual(2);
        expect(images[0].id).to.not.equal(images[1].id);
    });

    it('accepts an image_id from the images module when creating a vote', async () => {
        const vote = await createVote(images[0].id, subId, 1);
        createdVoteIds.push(vote.id);

        expect(vote.id).to.be.a('number');
    });

    it('lists the created vote under the same sub_id with embedded image data matching the source image', async () => {
        const votes = await listVotes(subId);
        const vote = votes.find((v) => v.image_id === images[0].id);

        expect(vote, 'vote should be present in the votes list').to.not.be.undefined;
        expect(vote?.image?.id).to.equal(images[0].id);
    });

    it('accepts an image_id from the images module when creating a favourite', async () => {
        const favourite = await createFavourite(images[0].id, subId);
        createdFavouriteIds.push(favourite.id);

        expect(favourite.id).to.be.a('number');
    });

    it('lists the created favourite under the same sub_id with embedded image data matching the source image', async () => {
        const favourites = await listFavourites(subId);
        const favourite = favourites.find((f) => f.image_id === images[0].id);

        expect(favourite, 'favourite should be present in the favourites list').to.not.be.undefined;
        expect(favourite?.image?.id).to.equal(images[0].id);
    });

    it('keeps votes and favourites independent: voting on an image does not create a phantom favourite for it', async () => {
        const vote = await createVote(images[1].id, subId, 1);
        createdVoteIds.push(vote.id);

        const favourites = await listFavourites(subId);
        const votes = await listVotes(subId);

        expect(favourites.some((f) => f.image_id === images[1].id)).to.equal(false);
        expect(votes.some((v) => v.image_id === images[1].id)).to.equal(true);
    });

    it('removing a favourite does not remove the vote for the same image', async () => {
        const favouritesBefore = await listFavourites(subId);
        const favouriteToRemove = favouritesBefore.find((f) => f.image_id === images[0].id);
        if (!favouriteToRemove) {
            throw new Error('expected favourite fixture to exist');
        }

        await deleteFavourite(favouriteToRemove.id);
        createdFavouriteIds.splice(createdFavouriteIds.indexOf(favouriteToRemove.id), 1);

        const favouritesAfter = await listFavourites(subId);
        const votesAfter = await listVotes(subId);

        expect(favouritesAfter.some((f) => f.image_id === images[0].id)).to.equal(false);
        expect(votesAfter.some((v) => v.image_id === images[0].id)).to.equal(true);
    });
});
