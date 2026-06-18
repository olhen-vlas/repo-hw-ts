# Integration testing scheme: TheCatAPI (images, votes, favourites)

Source: https://developers.thecatapi.com/ (OpenAPI spec doc).

## Modules under test

- **Images** — `GET /v1/images/search`. Produces `image_id`s consumed by the other two modules.
- **Votes** — `POST /v1/votes`, `GET /v1/votes?sub_id=`, `DELETE /v1/votes/{id}`. Each vote references an `image_id` and the read endpoint embeds the matching image object.
- **Favourites** — `POST /v1/favourites`, `GET /v1/favourites?sub_id=`, `DELETE /v1/favourites/{id}`. Same shape as votes: references an `image_id`, embeds the image object on read.

## Why integration tests (not just per-module unit tests)

Each module is simple and correct in isolation. The risk lives at the seams between modules:
- does an `image_id` produced by Images actually get accepted by Votes/Favourites;
- does the data round-trip correctly (the `image` object embedded in a vote/favourite must match the original image);
- do Votes and Favourites — two independent write-side modules referencing the same Images data — stay properly isolated from each other.

## Test cases

1. **Fixture setup** — fetch real images from the Images module and use their `id`s as fixtures (no hardcoded ids, so the suite stays valid as the underlying dataset changes).
2. **Image -> Vote** — an `image_id` from Images is accepted by `POST /votes`.
3. **Vote -> Image (consistency)** — `GET /votes?sub_id=` returns the created vote, and its embedded `image.id` matches the original image from step 1.
4. **Image -> Favourite** — an `image_id` from Images is accepted by `POST /favourites`.
5. **Favourite -> Image (consistency)** — `GET /favourites?sub_id=` returns the created favourite, and its embedded `image.id` matches the original image.
6. **Votes/Favourites isolation** — voting on image B (without favouriting it) creates a vote visible in the votes module but no phantom entry in the favourites module.
7. **Lifecycle isolation** — deleting the favourite for image A does not delete the vote for image A (no cascading side effects between modules).

## Test data isolation

`/v1/votes` and `/v1/favourites` are a public, shared sandbox — other people's tutorials write to the same dataset. Every test run generates a fresh `sub_id` (`hw13-<timestamp>-<random>`), so assertions only ever see data created by that run, and an `after` hook deletes everything the run created.

## Tooling

TypeScript + Mocha (runner) + Chai (assertions) + native `fetch`, run against the real `https://api.thecatapi.com/v1` over the network — genuine integration tests, not mocks. Requires `CAT_API_KEY` in a local `.env` file (free key, obtained from thecatapi.com).
