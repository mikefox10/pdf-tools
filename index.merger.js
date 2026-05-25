import PDFMerger from 'pdf-merger-js';

export async function mergePdfFiles(files, outputName = 'merged selected.pdf') {
    try {
        const merger = new PDFMerger();
        
        for (const file of files) {
            await merger.add(file);
        }
        
        await merger.save(outputName);
        return `✔ PDF mergeado exitosamente: ${outputName}`;
    } catch (error) {
        throw new Error(`Error al mergear PDFs: ${error.message}`);
    }
}

export async function mergeHardcoded(outputName = 'merded_hardcoded.pdf') {
    try {
        const merger = new PDFMerger();
        
        // Archivos hardcodeados - editar aquí los PDFs a mergear
        await merger.add('sample1.pdf');
        await merger.add('sample2.pdf');
        
        await merger.save(outputName);
        return `✔ PDF mergeado exitosamente: ${outputName}`;
    } catch (error) {
        throw new Error(`Error al mergear PDFs: ${error.message}`);
    }
}
