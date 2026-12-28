# Shuffle Wiki

The help pages for [Shuffle for Plasma](https://shuffleplasma.com), a desktop for
any Linux PC, especially tablets. Read them at [wiki.shuffleplasma.com](https://wiki.shuffleplasma.com).

The wiki explains how to use Shuffle, what changed in each release, and how its open source
parts work.

## Suggest a change

Found a mistake? Choose **Suggest a change to this page** at the bottom of any page, or open an
issue here. By sending a change, you agree that Good Input may use it. See
[LICENSE.md](LICENSE.md).

## Run it on your computer

You need Node.js 22.13 or later.

```sh
npm ci
npm run dev      # a live preview at http://localhost:4321
npm run build    # the finished site, in dist/
```

Each page is a Markdown file in `src/content/docs/`. [AGENTS.md](AGENTS.md) explains how the
pages are organized and the writing rules. A change goes live a minute or two after it is merged
into `main`.

## License

The wiki's words and pictures belong to Good Input. [Astro](https://astro.build) and
[Starlight](https://starlight.astro.build), which run it, keep their own licenses. See
[LICENSE.md](LICENSE.md).
