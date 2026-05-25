import fs from "fs";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

function getPosition(position, width, height) {
    switch (position) {
        case "bottom-center":
            return { x: width / 2 - 30, y: 20 };
        case "bottom-right":
            return { x: width - 60, y: 20 };
        case "bottom-left":
            return { x: 30, y: 20 };
        case "top-right":
            return { x: width - 60, y: height - 30 };
        default:
            return { x: width / 2 - 30, y: 20 };
    }
}

async function addPageNumbers(config) {
    const pdfBytes = fs.readFileSync(config.input);
    const pdfDoc = await PDFDocument.load(pdfBytes);

    const pages = pdfDoc.getPages();
    const totalPages = pages.length;

    const font = await pdfDoc.embedFont(
        StandardFonts[config.font.replace("-", "_")] || StandardFonts.Helvetica
    );

    pages.forEach((page, index) => {
        const { width, height } = page.getSize();

        const position = getPosition(config.position, width, height);

        const text = config.pageOf
            ? `Página ${index + 1} de ${totalPages}`
            : `${index + 1}`;

        page.drawText(text, {
            x: position.x,
            y: position.y,
            size: config.size,
            font,
            color: rgb(0, 0, 0)
        });
    });

    const out = await pdfDoc.save();
    fs.writeFileSync(config.output, out);
}

export default addPageNumbers;

// export default { addPageNumbers };