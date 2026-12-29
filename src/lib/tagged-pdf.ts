import {
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFNumber,
  PDFOperator,
  type PDFImage,
  type PDFPage,
  type PDFRef,
} from "pdf-lib";
import type { Block, TextBlock } from "./content";
import { CHARACTER_WIDTH, InvisibleFont } from "./invisible-font";
import { fillBox, placeText, type Box, type PlacedText } from "./locate";

export interface TaggedSlide {
  image: PDFImage;
  /** Description of the slide */
  alt?: string;
  blocks: Block[];
  /** Words of the slide, by color */
  words: Map<string, PlacedText[]>;
  /** Position of the elements, by key */
  boxes: Map<string, Box>;
}

export interface DocumentInfo {
  title?: string;
  lang?: string;
}

type LiteralObject = Record<string, string | PDFHexString | Record<string, string | number[]>>;

const FONT = "Invisible";

function operator(name: string, ...operands: (number | string | PDFHexString)[]) {
  return PDFOperator.of(
    name as Parameters<typeof PDFOperator.of>[0],
    operands.map((operand) => {
      if (typeof operand === "number") return PDFNumber.of(Number(operand.toFixed(4)));
      return typeof operand === "string" ? PDFName.of(operand) : operand;
    }),
  );
}

/**
 * PDF where each page is an image with its text, which is invisible, and the tags that tell
 * assistive technologies what is a title, a list or an image
 */
export class TaggedPdf {
  private readonly font: InvisibleFont;
  private readonly structure: PDFRef;
  private readonly root: PDFRef;
  private readonly sections: PDFRef[] = [];
  /** For each page, the tag of each marked content */
  private readonly parents: PDFRef[][] = [];
  private headingLevel = 0;

  constructor(readonly document: PDFDocument) {
    this.font = new InvisibleFont(document);
    this.structure = document.context.nextRef();
    this.root = document.context.nextRef();
  }

  addPage({ image, alt, blocks, words, boxes }: TaggedSlide, width: number, height: number) {
    const { context } = this.document;
    const page = this.document.addPage([width, height]);
    page.node.setFontDictionary(PDFName.of(FONT), this.font.ref);
    page.node.set(PDFName.of("StructParents"), PDFNumber.of(this.parents.length));
    page.node.set(PDFName.of("Tabs"), PDFName.of("S"));

    const parents: PDFRef[] = [];
    this.parents.push(parents);
    const section = context.nextRef();
    const children: PDFRef[] = [];
    const slideBox = { left: 0, top: 0, width, height };

    const addTag = (
      type: string,
      parent: PDFRef,
      kids: (tag: PDFRef) => PDFRef[] | number,
      entries: LiteralObject = {},
    ) => {
      const tag = context.nextRef();
      const K = kids(tag);
      context.assign(
        tag,
        context.obj({
          Type: "StructElem",
          S: type,
          P: parent,
          Pg: page.ref,
          K,
          ...entries,
        }),
      );
      return tag;
    };

    // Draw a content that belongs to a tag, and return its number in the page
    const mark = (type: string, tag: PDFRef, draw: () => void) => {
      const id = parents.push(tag) - 1;
      page.pushOperators(
        PDFOperator.of("BDC" as never, [PDFName.of(type), context.obj({ MCID: id }) as never]),
      );
      draw();
      page.pushOperators(operator("EMC"));
      return id;
    };

    const addText = (type: string, parent: PDFRef, texts: PlacedText[]) =>
      addTag(type, parent, (tag) => mark(type, tag, () => this.drawTexts(page, texts, height)));

    const addFigure = (parent: PDFRef, description: string, box: Box, draw: () => void) =>
      addTag("Figure", parent, (tag) => mark("Figure", tag, draw), {
        Alt: PDFHexString.fromText(description),
        A: {
          O: "Layout",
          Placement: "Block",
          BBox: [box.left, height - box.top - box.height, box.left + box.width, height - box.top],
        },
      });

    const place = (block: TextBlock) =>
      placeText(block, words.get(block.fill) ?? [], boxes.get(block.key) ?? slideBox);

    // The number of an item goes before its first word
    const placeLabel = (text: string, key: string, content: Block[]): PlacedText => {
      const box = boxes.get(key) ?? slideBox;
      const sentence = content.find((block) => block.type === "text");
      const word = sentence && place(sentence)[0];
      if (!word) return fillBox(text, box);
      return { ...word, text, x: Math.min(box.left, word.x - word.size), width: word.size };
    };

    const addBlock = (block: Block, parent: PDFRef): PDFRef => {
      if (block.type === "figure") {
        const box = boxes.get(block.key) ?? slideBox;
        return addFigure(parent, block.alt, box, () =>
          this.drawTexts(page, [fillBox(" ", box)], height),
        );
      }
      if (block.type === "text") {
        const texts = place(block);
        return addText(block.level ? this.heading(block.level) : "P", parent, texts);
      }
      const numbering = { O: "List", ListNumbering: block.ordered ? "Decimal" : "None" };
      return addTag(
        "L",
        parent,
        (list) =>
          block.items.map(({ label, key, blocks: content }) =>
            addTag("LI", list, (item) => {
              const labels = label ? [addText("Lbl", item, [placeLabel(label, key, content)])] : [];
              const body = addTag("LBody", item, (tag) =>
                content.map((child) => addBlock(child, tag)),
              );
              return [...labels, body];
            }),
          ),
        { A: numbering },
      );
    };

    const drawImage = () => page.drawImage(image, { x: 0, y: 0, width, height });
    if (alt) {
      children.push(addFigure(section, alt, slideBox, drawImage));
    } else {
      // Nothing describes the image: assistive technologies skip it, and read the text
      page.pushOperators(operator("BMC", "Artifact"));
      drawImage();
      page.pushOperators(operator("EMC"));
    }
    for (const block of blocks) children.push(addBlock(block, section));

    context.assign(
      section,
      context.obj({ Type: "StructElem", S: "Sect", P: this.root, Pg: page.ref, K: children }),
    );
    this.sections.push(section);
  }

  /** Add the tags and the information about the document, once all the pages are added */
  finish({ title, lang }: DocumentInfo) {
    const { context, catalog } = this.document;
    this.font.embed();

    context.assign(
      this.root,
      context.obj({ Type: "StructElem", S: "Document", P: this.structure, K: this.sections }),
    );
    const parentTree = context.register(
      context.obj({
        Nums: this.parents.flatMap((refs, page) => [page, context.register(context.obj(refs))]),
      }),
    );
    context.assign(
      this.structure,
      context.obj({
        Type: "StructTreeRoot",
        K: [this.root],
        ParentTree: parentTree,
        ParentTreeNextKey: this.parents.length,
      }),
    );
    catalog.set(PDFName.of("StructTreeRoot"), this.structure);
    catalog.set(PDFName.of("MarkInfo"), context.obj({ Marked: true }));
    if (lang) catalog.set(PDFName.of("Lang"), PDFHexString.fromText(lang));

    if (title) {
      this.document.setTitle(title, { showInWindowTitleBar: true });
      const metadata = context.stream(Buffer.from(titleMetadata(title)), {
        Type: "Metadata",
        Subtype: "XML",
      });
      catalog.set(PDFName.of("Metadata"), context.register(metadata));
    }
  }

  /** Tag of a heading. Levels can't be skipped: a title of level 3 can't follow one of level 1 */
  private heading(level: number): string {
    this.headingLevel = Math.min(level, this.headingLevel + 1);
    return `H${this.headingLevel}`;
  }

  private drawTexts(page: PDFPage, texts: PlacedText[], pageHeight: number) {
    page.pushOperators(operator("BT"), operator("Tr", 3)); // Invisible
    for (const { text, x, y, width, size, matrix } of texts) {
      const [a, b, c, d, e, f] = matrix as [number, number, number, number, number, number];
      const natural = Array.from(text).length * CHARACTER_WIDTH * size;
      page.pushOperators(
        operator("Tf", FONT, Math.max(size, 1)),
        operator("Tz", (Math.max(width, 1) / Math.max(natural, 1)) * 100),
        // From the top of the slide to the bottom of the page
        operator("Tm", a, -b, -c, d, a * x + c * y + e, pageHeight - (b * x + d * y + f)),
        operator("Tj", this.font.encode(text)),
      );
    }
    page.pushOperators(operator("ET"));
  }
}

function titleMetadata(title: string): string {
  const escaped = title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
  <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
    <rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/">
      <dc:title><rdf:Alt><rdf:li xml:lang="x-default">${escaped}</rdf:li></rdf:Alt></dc:title>
    </rdf:Description>
  </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>`;
}
