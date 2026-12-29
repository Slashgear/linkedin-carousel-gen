# Contributing

Thanks for your interest in contributing to LinkedIn Carousel Generator!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/linkedin-carousel-gen.git`
3. Install dependencies: `bun install`
4. Create a branch: `git checkout -b feature/your-feature`

## Development

```bash
bun install          # Install dependencies
bun run storybook    # Start Storybook for component development
bun run generate     # Test PDF generation
bun run test         # Run tests
bun run test:update  # Update the images of tests/snapshots/, when a change of the slides is wanted
bun run test:package # Install the built package in an empty project, run it and the examples of the docs with Node and Bun
bun run build        # Build the npm package into dist/
bun run build-storybook  # Build static Storybook into storybook-static/
bun run typecheck    # Type check
bun run lint         # Lint code
bun run format       # Format code
```

## Before Submitting

Please ensure:

- [ ] `bun run test` passes
- [ ] `bun run typecheck` passes
- [ ] `bun run lint` passes
- [ ] `bun run format:check` passes
- [ ] Examples build successfully: `bun run examples/tips-carousel/index.tsx`
- [ ] New features have Storybook stories

## Pull Request Process

1. Update documentation if needed
2. Add/update Storybook stories for UI changes
3. **Add a changeset** (see below)
4. Ensure CI passes
5. Request review from maintainers

## Visual Tests

`bun run test` draws the slides of the stories, and compares them with the images in `tests/snapshots/`. When a slide changes, the test fails and puts its new image and the differences in `out/visual-diffs/`. CI attaches them to its run.

If the change is wanted, run `bun run test:update` and commit the new images: reviewers can compare them in the pull request.

## Changesets and Releases

This project uses [Changesets](https://github.com/changesets/changesets) to manage versions and changelogs.

### Adding a Changeset

When you make a change that should be released, add a changeset:

```bash
bunx changeset
```

You'll be prompted to:

1. Select the type of change: `patch` (bug fix), `minor` (new feature), or `major` (breaking change)
2. Write a summary of your changes (this will appear in the changelog)

This creates a markdown file in `.changeset/` describing your change.

### What Happens on Merge

When your PR is merged to `main`:

1. The release workflow detects the changeset
2. A "Version Packages" PR is automatically created/updated
3. When maintainers merge the Version PR:
   - The version is bumped
   - CHANGELOG.md is updated
   - The package is published to npm, with [trusted publishing](https://docs.npmjs.com/trusted-publishers)
   - A GitHub Release is created

### When to Add a Changeset

Add a changeset for:

- New features
- Bug fixes
- Breaking changes
- Dependency updates that affect users

Skip changesets for:

- Documentation-only changes
- Internal refactors with no user impact
- CI/tooling changes

## Adding New Slides

1. Create component in `src/slides/generic/`
2. Export from `src/slides/generic/index.ts`
3. Add Storybook stories in `src/stories/slides/`
4. Describe each prop with a `/** */` comment
5. Use semantic HTML (`h1`, `ul`, `li`...) and `aria-hidden` on decorations: they become the tags of the PDF
6. Update `docs/USAGE.md` if needed

## Adding New Base Components

1. Add the component to `src/slides/components.tsx`
2. Add Storybook stories in `src/stories/components/`
3. Update the table in `README.md` and `docs/USAGE.md`

## Adding New Themes

1. Create preset in `src/theme/presets/`
2. Export from `src/theme/index.ts`
3. Update `docs/THEMES.md`

## Adding New Examples

1. Create a folder in `examples/`: `slides.tsx` for the slides, which Storybook displays too, and `index.tsx` to load the files and generate the PDF
2. Use a fictional brand, and only fonts and images with a license that allows it. Add their license or credits next to them
3. Add a gallery in `src/stories/galleries/`, and the example to `.github/workflows/`
4. Add it to `scripts/generate-previews.tsx`, run `bun scripts/generate-previews.tsx`, and add the image to `README.md`

## Documentation

- `README.md` and `docs/` are written for people who install the package from npm. Their examples import from `@slashgear/linkedin-carousel-gen/...`.
- Storybook displays these same files under **Guides**, from the pages in `src/stories/guides/`.
- `bun run test:package` checks the types of every `tsx` example, and runs the one of the Quick Start. An example that starts with a JSX tag doesn't need its imports.
- Describe the props of slides and components with `/** */` comments: Storybook displays them.
- Stories use the [CSF 4](https://storybook.js.org/docs/api/csf/csf-next) format: `preview.meta()` and `meta.story()`.
- In the stories, the comment above `meta` says what the slide or component is for, when to use it, and how long its texts can be. The comment above each story says what it shows.
- Add new slides to `src/stories/guides/SlideChooser.tsx`, and to the order of the menu in `.storybook/main.ts`.

## Code Style

- TypeScript strict mode
- Formatting with `bun fmt`
- Linting with `bun lint`

## Questions?

Open an issue for any questions or suggestions.
