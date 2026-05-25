# 📄 PDF Tool

Una herramienta interactiva de línea de comandos para manipular archivos PDF. Permite paginar PDFs con números y sumatoria, además de combinar múltiples PDFs en uno solo.

## Características

- ✨ **Paginar PDF**: Añade números de página a tus PDFs con configuración personalizable
  - Posiciones ajustables (abajo-centro, abajo-derecha, abajo-izquierda, arriba-derecha)
  - Múltiples fuentes (Helvetica, Times-Roman, Courier)
  - Tamaño de fuente configurable
  - Formato "Página X de Y" opcional
  
- 🔀 **Mergear PDFs**: Combina múltiples PDFs en un solo archivo
  - Selecciona archivos desde el directorio actual
  - Usa listas hardcodeadas en el código
  - Nombre de salida personalizable

## Requisitos

- Node.js (v14 o superior)
- npm

## Instalación

1. Clona el repositorio:
```bash
git clone <tu-repo>
cd mergepdf
```

2. Instala las dependencias:
```bash
npm install
```

## Uso

Ejecuta la herramienta con:
```bash
node index.js
```

Se abrirá un menú interactivo con las siguientes opciones:

```
╔════════════════════════════════════════╗
║        📄  PDF Tool - Menú Principal   ║
╠════════════════════════════════════════╣
║ 1) Paginar PDF   ✨                    ║
║ 2) Mergear PDFs  🔀                    ║
║ 3) Salir       👋                      ║
╚════════════════════════════════════════╝
```

### 1) Paginar PDF

Permite añadir números de página a un PDF:

- Ingresa la ruta del PDF de entrada (valida que exista)
- Configura la posición del número
- Elige la fuente
- Define el tamaño de fuente
- Elige si usar formato "Página X de Y"
- El PDF se genera automáticamente con sufijo `_paginated.pdf`

**Ejemplo:**
```
Entrada: documento.pdf
Salida: documento_paginated.pdf
```

### 2) Mergear PDFs

Tienes dos opciones:

#### Opción A: Usar archivos del directorio
- La herramienta detecta todos los PDFs en el directorio actual
- Selecciona los archivos por número, ej: `1,3,5` o `all` para todos
- Define el nombre del archivo de salida

#### Opción B: Usar lista hardcodeada
- Edita los archivos en `index.merger.js` (función `mergeHardcoded`)
- Ejecuta la opción desde el menú
- El resultado se guarda con el nombre configurado

## Estructura del proyecto

```
.
├── index.js              # Menú principal
├── index.merger.js       # Lógica de merge de PDFs
├── commands/
│   └── paginate.js       # Lógica de paginación
├── package.json          # Dependencias
└── README.md             # Este archivo
```

## Dependencias

- **inquirer**: Interface interactiva de usuario
- **pdf-merger-js**: Combina archivos PDF
- **pdf-lib**: Manipula y genera archivos PDF

## Ejemplos de uso

### Paginar un documento
```bash
$ node index.js
# Selecciona opción 1
# Ingresa: documento.pdf
# Elige posición, fuente y tamaño
```

### Mergear 3 PDFs
```bash
$ node index.js
# Selecciona opción 2
# Elige opción 1 (usar directorio)
# Selecciona: 1,2,3
# Ingresa nombre de salida: compilado.pdf
```

### Usar lista hardcodeada
Edita `index.merger.js`:
```javascript
export async function mergeHardcoded(outputName = 'output.pdf') {
    const merger = new PDFMerger();
    
    await merger.add('archivo1.pdf');
    await merger.add('archivo2.pdf');
    await merger.add('archivo3.pdf');
    
    await merger.save(outputName);
}
```

Luego en el menú selecciona opción 2 → 2

## Notas

- Los archivos PDF de entrada deben existir en el sistema
- Los nombres de salida se guardan en el directorio actual
- La validación de entrada asegura que los PDFs existan antes de procesarlos

## Licencia

MIT

