import {
  decodePDFRawStream,
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFNumber,
  type PDFObject,
  PDFRawStream,
  type PDFRef,
} from "pdf-lib";

/** A tag of the PDF with its text or its children, such as ["H1", "Title"] */
export type Tag = [type: string, content: string | Tag[]];

const read = (stream: PDFObject | undefined) =>
  Buffer.from(decodePDFRawStream(stream as PDFRawStream).decode()).toString("latin1");

/** Read the tags of a PDF as assistive technologies do, with the text that each one contains */
export function readTags(pdf: PDFDocument): Tag[] {
  const { context, catalog } = pdf;
  const name = (key: string) => PDFName.of(key);
  const pages = new Map<PDFRef, string[]>();

  for (const page of pdf.getPages()) {
    const contents = page.node.Contents() as PDFArray;
    const content = contents
      .asArray()
      .map((ref) => read(context.lookup(ref)))
      .join("\n");
    const font = page.node
      .Resources()!
      .lookup(name("Font"), PDFDict)
      .lookup(name("Invisible"), PDFDict);
    const characters = new Map(
      Array.from(
        read(font.lookup(name("ToUnicode"))).matchAll(/^<(\w{4})> <(\w+)>$/gm),
        ([, code, units]) => [
          code!,
          String.fromCharCode(...units!.match(/.{4}/g)!.map((unit) => Number.parseInt(unit, 16))),
        ],
      ),
    );
    const texts: string[] = [];
    for (const [, id, marked] of content.matchAll(/\/MCID (\d+)\s*>>\s*BDC(.*?)EMC/gs)) {
      texts[Number(id)] = Array.from(marked!.matchAll(/<(\w+)> Tj/g), ([, codes]) =>
        codes!
          .match(/.{4}/g)!
          .map((code) => characters.get(code))
          .join(""),
      ).join("");
    }
    pages.set(page.ref, texts);
  }

  const readTag = (tag: PDFDict): Tag => {
    const type = tag.lookup(name("S"), PDFName).decodeText();
    const alt = tag.lookup(name("Alt"));
    if (alt instanceof PDFHexString) return [type, alt.decodeText()];

    const children = tag.lookup(name("K"));
    if (children instanceof PDFNumber) {
      return [type, pages.get(tag.get(name("Pg")) as PDFRef)![children.asNumber()]!];
    }
    return [type, readChildren(children as PDFArray)];
  };
  const readChildren = (children: PDFArray) =>
    children.asArray().map((ref) => readTag(context.lookup(ref, PDFDict)));

  const structure = catalog.lookup(name("StructTreeRoot"), PDFDict);
  return readChildren(structure.lookup(name("K"), PDFArray));
}
