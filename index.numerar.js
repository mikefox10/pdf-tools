import fs from "fs";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

async function addPageNumbers(inputPath, outputPath) {
    const pdfBytes = fs.readFileSync(inputPath);
    const pdfDoc = await PDFDocument.load(pdfBytes);

    const pages = pdfDoc.getPages();
    const totalPages = pages.length;

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    pages.forEach((page, index) => {
        const { width, height } = page.getSize();

        page.drawText(`Página ${index + 1} de ${totalPages}`, {
            x: width / 2 - 40,
            y: 20,
            size: 10,
            font,
            color: rgb(0, 0, 0),
        });
    });

    const pdfOut = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfOut);
}

addPageNumbers("CV_Miguel_Ruiz_IMPUESTOS_o.pdf.pdf", "MiguelRuiz_CV__.pdf");