import { expect, test } from 'bun:test';

const read = name => Bun.file(`${import.meta.dir}/${name}`).text();
const sites = [...(await read('bar.js')).matchAll(/\{ path: '([a-z][a-z0-9-]*)', name: '([^']+)', color: '([^']+)'(?:, short: '[^']+')? \}/g)];

test('the bar names sites', () => expect(sites.length).toBeGreaterThan(5));

test.each(sites.map(([, path, name, color]) => [path, name, color]))('%s is everywhere a site is named', async (path, name, color) => {
	const card = (await read('index.html')).split('<li').find(item => item.includes(`<a href="/${path}/">`));

	expect(await Bun.file(`${import.meta.dir}/icons/${path}.svg`).exists()).toBe(true);
	expect(card).toContain(`--color: ${color}`);
	expect(card).toContain(`/>${name}</h2>`);
	expect(await read('robots.txt')).toContain(`https://fatlard1993.github.io/${path}/sitemap.xml`);
	expect(await read('llms.txt')).toContain(`[${name}](https://fatlard1993.github.io/${path}/)`);
});

test("the front page's own files are here", async () => {
	const named = [...(await read('index.html')).matchAll(/(?:src|href)="\/((?:icons|mods|shots)\/[^"]+|[\w-]+\.(?:css|js))"/g)];

	expect(named.length).toBeGreaterThan(20);
	for (const [, file] of named) expect([file, await Bun.file(`${import.meta.dir}/${file}`).exists()]).toEqual([file, true]);
});
