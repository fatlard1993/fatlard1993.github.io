# fatlard1993.github.io

[The front page](https://fatlard1993.github.io/) of the project sites, and the bar that joins them. GitHub Pages serves this repository as it is: nothing is built.

- `index.html` and `style.css` are the front page.
- `bar.js` is the bar that joins the sites for someone who came in by the front page. Each site's pages load it from their head, and it draws nothing when the site was opened any other way.
- `robots.txt`, `sitemap.xml` and `llms.txt` name the sites for search engines and language models' tools, which look for them only at the root of a host.

## Adding a site

1. Put it in `SITES` in `bar.js`, with its icon in `icons/`. The bar has it on every site within minutes.
2. Give it a card in `index.html`, and a line in `robots.txt` and `llms.txt`. `bun test` names any it is missing from.
3. Have its pages load the bar, from the head and without `defer`, so it is there from the first paint:

   ```html
   <script src="https://fatlard1993.github.io/bar.js"></script>
   ```

4. End its pages with a link here, so the way up is there without the bar.

The bar takes its 36 pixels from the page's height, so a site that fills the window still fits. It draws nothing on any other host.
