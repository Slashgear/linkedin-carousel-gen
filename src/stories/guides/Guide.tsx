import { Markdown } from "@storybook/addon-docs/blocks";

const REPOSITORY = "https://github.com/Slashgear/linkedin-carousel-gen/blob/main/";

/** Display a Markdown file of the repository, or one of its sections */
export function Guide({
  markdown,
  path,
  section,
}: {
  markdown: string;
  /** Path of the file in the repository, to resolve its links */
  path: string;
  /** Title of the only section to display */
  section?: string;
}) {
  const content = section
    ? markdown.split(`\n## ${section}\n`)[1]!.split(/\n## /)[0]!.replace(/^/, `# ${section}\n`)
    : markdown;

  // Relative links only work on GitHub
  const links = content.replace(
    /\]\((?!https?:)([^)]+)\)/g,
    (_, link: string) => `](${new URL(link, REPOSITORY + path).href})`,
  );

  return <Markdown>{links}</Markdown>;
}
