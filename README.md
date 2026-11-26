## bintoca docs

Content and web application for docs.bintoca.com

## Blog

Posts are Markdown files in `content/blog/` with TOML frontmatter. Copy `content/blog/_template.md` to `content/blog/<slug>.md`, fill in the frontmatter, and remove `draft = true` to publish. The index at `/blog` and the feed at `/blog/feed.xml` are generated at build time.

Images belong in `assets/blog/<slug>/` and are copied to `/blog/assets/<slug>/`. Reference them with absolute paths, for example:

```markdown
![Screenshot](/blog/assets/my-post/screenshot.png)
```

Run `npm run dev` to build and preview, or `npm run deploy` to publish. Set `BLOG_DRAFTS=1` to include drafts in a local build.

## License

The content folder is licensed under a [CC0-1.0](LICENSE).

All other code in this repository is licensed under a [Apache-2.0 WITH LLVM-exception license](LICENSE-CODE).
