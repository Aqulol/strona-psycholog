import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../out/index.html', import.meta.url), 'utf8');
const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(match => JSON.parse(match[1]));
const localBusinesses = blocks.flatMap(block => block['@graph'] ?? [block])
  .filter(entity => entity['@type'] === 'LocalBusiness');

test('LocalBusiness JSON-LD includes visible image and price range', () => {
  assert.ok(localBusinesses.length > 0, 'LocalBusiness JSON-LD is present');
  const office = localBusinesses[0];
  assert.equal(office.image, 'https://psychologplebaniak.pl/images/portret2.webp');
  assert.equal(office.priceRange, '200 zł / 50 min');
});

test('LocalBusiness JSON-LD includes geo coordinates of the office', () => {
  const office = localBusinesses[0];
  assert.equal(office.geo?.['@type'], 'GeoCoordinates');
  assert.ok(Math.abs(office.geo.latitude - 51.1067) < 0.001);
  assert.ok(Math.abs(office.geo.longitude - 17.0429) < 0.001);
});

test('/o-mnie/ is a ProfilePage about the same Person as the rest of the site', async () => {
  const about = await readFile(new URL('../out/o-mnie/index.html', import.meta.url), 'utf8');
  const nodes = [...about.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1])).flatMap(block => block['@graph'] ?? [block]);
  const person = nodes.find(node => node['@type'] === 'Person');
  const profile = nodes.find(node => node['@type'] === 'ProfilePage');
  assert.deepEqual(profile?.mainEntity, { '@type': 'Person', '@id': person['@id'], name: person.name });
  assert.equal(profile.url, person.url);
});
