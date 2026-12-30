export type CodePartType = "text" | "keyword" | "string" | "comment" | "number";

export interface CodePart {
  type: CodePartType;
  text: string;
}

// The words shared by the most common languages. A word that is not one in the language of the
// code is rare, and only has the wrong color
const KEYWORDS =
  "abstract as async await break case catch class const continue def default defer del do elif " +
  "else end enum except export extends false finally fn for foreach from func function go if " +
  "impl implements import in instanceof interface is lambda let match mod mut namespace new nil " +
  "None not null of or and package pass private protected pub public raise readonly return self " +
  "static struct super switch this throw trait True False true try type typeof undefined use " +
  "using val var void when where while with yield " +
  "SELECT FROM WHERE JOIN LEFT INNER ON GROUP ORDER BY HAVING LIMIT INSERT INTO VALUES UPDATE " +
  "SET DELETE CREATE TABLE AND OR NOT AS WITH";

const PARTS = new RegExp(
  [
    // `#` starts a comment in Python or Bash, but not in "#fff" or "this.#name"
    String.raw`(?<comment>\/\*[\s\S]*?(?:\*\/|$)|<!--[\s\S]*?(?:-->|$)|(?<![:\w])\/\/.*|(?<!\S)#(?=[\s!]).*|(?<!\S)-- .*)`,
    String.raw`(?<string>"""[\s\S]*?(?:"""|$)|\`(?:\\[\s\S]|[^\`\\])*(?:\`|$)|"(?:\\.|[^"\\\n])*"|(?<!\w)'(?:\\.|[^'\\\n])*')`,
    String.raw`(?<number>(?<![\w$#-])\d[\w.]*)`,
    String.raw`(?<keyword>(?<![\w$.#-])(?:${KEYWORDS.replaceAll(" ", "|")})(?![\w$-]))`,
  ].join("|"),
  "g",
);

/** Split a code into lines, and each line into parts to color. It doesn't depend on the language */
export function readCode(code: string): CodePart[][] {
  const lines: CodePart[][] = [[]];

  function add(type: CodePartType, text: string) {
    for (const [index, line] of text.split("\n").entries()) {
      if (index > 0) lines.push([]);
      if (line) lines.at(-1)!.push({ type, text: line });
    }
  }

  // Tabs have no width in Satori
  const text = code
    .replace(/\r\n?/g, "\n")
    .replaceAll("\t", "  ")
    .replace(/^\n+|\s+$/g, "");
  let end = 0;
  for (const match of text.matchAll(PARTS)) {
    add("text", text.slice(end, match.index));
    const [type] = Object.entries(match.groups!).find(([, value]) => value !== undefined)!;
    add(type as CodePartType, match[0]);
    end = match.index + match[0].length;
  }
  add("text", text.slice(end));
  return lines;
}
