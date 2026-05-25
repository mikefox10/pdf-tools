import fs from "fs/promises";
import path from "path";
import inquirer from "inquirer";
import addPageNumbers from "./commands/paginate.js";
import { mergePdfFiles, mergeHardcoded } from "./index.merger.js";

async function mainMenu() {
    console.log("╔════════════════════════════════════════╗");
    console.log("║        📄  PDF Tool - Menú Principal   ║");
    console.log("╠════════════════════════════════════════╣");
    console.log("║ 1) Paginar PDF   ✨                    ║");
    console.log("║ 2) Mergear PDFs  🔀                    ║");
    console.log("║ 3) Salir       👋                      ║");
    console.log("╚════════════════════════════════════════╝");
    console.log("");

    const answer = await inquirer.prompt([
        {
            type: "input",
            name: "action",
            message: "Elige 1, 2 o 3:",
            validate: (input) => {
                const choice = input.trim();
                return choice === "1" || choice === "2" || choice === "3" ? true : "Por favor ingresa 1, 2 o 3.";
            }
        }
    ]);

    switch (answer.action.trim()) {
        case "1":
            await paginateMenu();
            break;
        case "2":
            await mergeMenu();
            break;
        default:
            console.log("Bye 👋");
    }
}

async function mergeMenu() {
    console.log("╔════════════════════════════════════════╗");
    console.log("║      🔀 PDF Merge - Combinar archivos  ║");
    console.log("╠════════════════════════════════════════╣");
    console.log("║ 1) Usar archivos desde el directorio   ║");
    console.log("║ 2) Usar lista hardcodeada en el código ║");
    console.log("║ 3) Volver al menú principal            ║");
    console.log("╚════════════════════════════════════════╝");
    console.log("");

    const { source } = await inquirer.prompt([
        {
            type: "input",
            name: "source",
            message: "Elige 1, 2 o 3:",
            validate: (input) => {
                const option = input.trim();
                return option === "1" || option === "2" || option === "3" ? true : "Por favor ingresa 1, 2 o 3.";
            }
        }
    ]);

    if (source.trim() === "3") {
        return;
    }

    if (source.trim() === "2") {
        const { output } = await inquirer.prompt([
            {
                type: "input",
                name: "output",
                message: "Nombre de salida para el PDF combinado:",
                default: "merged.pdf"
            }
        ]);

        await mergeHardcoded(output.trim() || "merged.pdf");
        console.log(`✔ Merge completo: ${output}`);
        return;
    }

    const directory = process.cwd();
    const pdfFiles = await getPdfFiles(directory);

    if (pdfFiles.length === 0) {
        console.log("No se encontraron archivos PDF en el directorio actual.");
        return;
    }

    printPdfList(pdfFiles);

    const { selection } = await inquirer.prompt([
        {
            type: "input",
            name: "selection",
            message: "Ingresa los números separados por coma o 'all' para todos:",
            validate: (input) => {
                const parsed = parseSelection(input, pdfFiles.length);
                return parsed ? true : `Por favor ingresa números entre 1 y ${pdfFiles.length}, o 'all'.`;
            }
        }
    ]);

    const selectedIndexes = parseSelection(selection, pdfFiles.length);
    const selectedFiles = selectedIndexes.map((index) => path.join(directory, pdfFiles[index - 1]));

    const { output } = await inquirer.prompt([
        {
            type: "input",
            name: "output",
            message: "Nombre de salida para el PDF combinado:",
            default: "merged.pdf"
        }
    ]);

    await mergePdfFiles(selectedFiles, output.trim() || "merged.pdf");
    console.log(`✔ Merge completo: ${output}`);
}

async function getPdfFiles(directory) {
    const files = await fs.readdir(directory);
    return files.filter((file) => file.toLowerCase().endsWith(".pdf"));
}

function printPdfList(files) {
    console.log("Archivos PDF detectados:");
    files.forEach((file, index) => {
        console.log(`  ${index + 1}) ${file}`);
    });
    console.log("");
}

function parseSelection(input, max) {
    const value = input.trim().toLowerCase();
    if (value === "all" || value === "todos") {
        return Array.from({ length: max }, (_, i) => i + 1);
    }

    const parts = value.split(/[,\s]+/).filter(Boolean);
    const indexes = parts.map((part) => Number(part));
    if (indexes.some((num) => Number.isNaN(num) || num < 1 || num > max)) {
        return null;
    }

    return Array.from(new Set(indexes));
}

async function paginateMenu() {
    // Validar archivo de entrada
    const { input } = await inquirer.prompt([
        {
            type: "input",
            name: "input",
            message: "Ruta del PDF de entrada:",
            default: "input.pdf",
            validate: async (value) => {
                try {
                    await fs.access(value);
                    return true;
                } catch {
                    return `El archivo no existe: ${value}`;
                }
            }
        }
    ]);

    // Generar nombre de salida por defecto basado en el archivo de entrada
    const inputFilename = path.parse(input).name;
    const defaultOutput = `${inputFilename}_paginated.pdf`;

    const { output } = await inquirer.prompt([
        {
            type: "input",
            name: "output",
            message: "Ruta del PDF de salida:",
            default: defaultOutput
        }
    ]);

    // Mostrar opciones de posición
    const positions = ["bottom-center", "bottom-right", "bottom-left", "top-right"];
    console.log("╔════════════════════════════════════════╗");
    console.log("║         Posición del número            ║");
    console.log("╠════════════════════════════════════════╣");
    positions.forEach((pos, i) => {
        console.log(`║ ${i + 1}) ${pos.padEnd(35)} ║`);
    });
    console.log("╚════════════════════════════════════════╝");

    const { positionChoice } = await inquirer.prompt([
        {
            type: "input",
            name: "positionChoice",
            message: "Elige 1, 2, 3 o 4:",
            validate: (val) => ["1", "2", "3", "4"].includes(val.trim()) ? true : "Por favor ingresa 1, 2, 3 o 4.",
            default: "1"
        }
    ]);
    const position = positions[parseInt(positionChoice) - 1];

    // Mostrar opciones de fuente
    const fonts = ["Helvetica", "Times-Roman", "Courier"];
    console.log("╔════════════════════════════════════════╗");
    console.log("║             Fuente de letra            ║");
    console.log("╠════════════════════════════════════════╣");
    fonts.forEach((font, i) => {
        console.log(`║ ${i + 1}) ${font.padEnd(35)} ║`);
    });
    console.log("╚════════════════════════════════════════╝");

    const { fontChoice } = await inquirer.prompt([
        {
            type: "input",
            name: "fontChoice",
            message: "Elige 1, 2 o 3:",
            validate: (val) => ["1", "2", "3"].includes(val.trim()) ? true : "Por favor ingresa 1, 2 o 3.",
            default: "1"
        }
    ]);
    const font = fonts[parseInt(fontChoice) - 1];

    const { size } = await inquirer.prompt([
        {
            type: "number",
            name: "size",
            message: "Tamaño de fuente (en puntos):",
            default: 10,
            validate: (val) => val > 0 ? true : "El tamaño debe ser mayor a 0."
        }
    ]);

    const { pageOf } = await inquirer.prompt([
        {
            type: "confirm",
            name: "pageOf",
            message: "Formato 'Página X de Y'?",
            default: true
        }
    ]);

    const config = { input, output, position, font, size, pageOf };
    await addPageNumbers(config);
    console.log("✔ PDF generado correctamente");
}

mainMenu();