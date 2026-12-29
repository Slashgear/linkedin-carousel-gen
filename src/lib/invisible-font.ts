import { PDFHexString, PDFName, type PDFDocument, type PDFRef } from "pdf-lib";

const UNITS_PER_EM = 1000;
/** Width of every character, in em */
export const CHARACTER_WIDTH = 0.5;

/** TrueType font with two empty glyphs: the mandatory one, and the one of all the characters */
function emptyFont(): Uint8Array {
  const words = (...values: number[]) => {
    const bytes = Buffer.alloc(values.length * 2);
    for (const [index, value] of values.entries()) bytes.writeUInt16BE(value & 0xffff, index * 2);
    return bytes;
  };
  const advance = UNITS_PER_EM * CHARACTER_WIDTH;
  // In the alphabetical order that the format requires
  const tables: [string, Buffer][] = [
    ["glyf", words(0, 0)],
    // Version, revision, checksum, magic number, flags, units per em, dates, bounding box, style,
    // smallest size, direction, and formats of the "loca" and "glyf" tables
    [
      "head",
      words(
        1,
        0,
        1,
        0,
        0,
        0,
        0x5f0f,
        0x3cf5,
        0,
        UNITS_PER_EM,
        ...Array(8).fill(0),
        0,
        0,
        advance,
        UNITS_PER_EM,
        0,
        8,
        2,
        0,
        0,
      ),
    ],
    // Version, ascender, descender, line gap, widest glyph, unused metrics, glyphs in "hmtx"
    ["hhea", words(1, 0, UNITS_PER_EM, 0, 0, advance, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 2)],
    ["hmtx", words(advance, 0, advance, 0)],
    ["loca", words(0, 0, 0)],
    // Version, number of glyphs, and limits that empty glyphs don't use
    ["maxp", words(1, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)],
  ];

  const checksum = (data: Buffer) => {
    let sum = 0;
    for (let index = 0; index < data.length; index += 4)
      sum = (sum + data.readUInt32BE(index)) >>> 0;
    return sum;
  };
  const pad = (data: Buffer) => Buffer.concat([data, Buffer.alloc(-data.length & 3)]);

  const directory = [words(1, 0, tables.length, 64, 2, tables.length * 16 - 64)];
  let offset = 12 + tables.length * 16;
  for (const [name, data] of tables) {
    const entry = Buffer.alloc(16);
    entry.write(name, "latin1");
    entry.writeUInt32BE(checksum(pad(data)), 4);
    entry.writeUInt32BE(offset, 8);
    entry.writeUInt32BE(data.length, 12);
    directory.push(entry);
    offset += pad(data).length;
  }
  return Buffer.concat([...directory, ...tables.map(([, data]) => pad(data))]);
}

const hex = (value: number) => value.toString(16).padStart(4, "0");

/**
 * Font of the text that is read and copied but not displayed. It accepts all the characters,
 * including the ones that the fonts of the slides don't have.
 */
export class InvisibleFont {
  readonly ref: PDFRef;
  private readonly codes = new Map<string, number>();

  constructor(private readonly document: PDFDocument) {
    this.ref = document.context.nextRef();
  }

  encode(text: string): PDFHexString {
    let encoded = "";
    for (const character of text) {
      if (!this.codes.has(character)) this.codes.set(character, this.codes.size + 1);
      encoded += hex(this.codes.get(character)!);
    }
    return PDFHexString.of(encoded);
  }

  /** Add the font to the document, once all the texts are encoded */
  embed() {
    const { context } = this.document;
    const stream = (data: Uint8Array | string, dict = {}) =>
      context.register(context.flateStream(data, dict));
    const name = PDFName.of("Invisible");
    const system = {
      Registry: PDFHexString.fromText("Adobe"),
      Ordering: PDFHexString.fromText("Identity"),
      Supplement: 0,
    };
    const file = emptyFont();

    const glyphs = Buffer.alloc((this.codes.size + 1) * 2);
    for (const code of this.codes.values()) glyphs.writeUInt16BE(1, code * 2);

    const font = context.obj({
      Type: "Font",
      Subtype: "CIDFontType2",
      BaseFont: name,
      CIDSystemInfo: system,
      DW: UNITS_PER_EM * CHARACTER_WIDTH,
      CIDToGIDMap: stream(glyphs),
      FontDescriptor: context.register(
        context.obj({
          Type: "FontDescriptor",
          FontName: name,
          Flags: 4,
          FontBBox: [0, 0, UNITS_PER_EM * CHARACTER_WIDTH, UNITS_PER_EM],
          ItalicAngle: 0,
          Ascent: UNITS_PER_EM,
          Descent: 0,
          CapHeight: UNITS_PER_EM,
          StemV: 80,
          FontFile2: stream(file, { Length1: file.length }),
        }),
      ),
    });

    context.assign(
      this.ref,
      context.obj({
        Type: "Font",
        Subtype: "Type0",
        BaseFont: name,
        Encoding: "Identity-H",
        DescendantFonts: [context.register(font)],
        ToUnicode: stream(this.toUnicode()),
      }),
    );
  }

  private toUnicode(): string {
    const entries = Array.from(this.codes, ([character, code]) => {
      const units = Array.from({ length: character.length }, (_, index) =>
        hex(character.charCodeAt(index)),
      );
      return `<${hex(code)}> <${units.join("")}>`;
    });
    const sections: string[] = [];
    // The format allows 100 characters per section
    for (let index = 0; index < entries.length; index += 100) {
      const section = entries.slice(index, index + 100);
      sections.push(`${section.length} beginbfchar\n${section.join("\n")}\nendbfchar`);
    }
    return `/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000> <ffff>
endcodespacerange
${sections.join("\n")}
endcmap
CMapName currentdict /CMap defineresource pop
end
end`;
  }
}
