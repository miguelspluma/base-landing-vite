import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const inputDir = path.resolve('src/img');
const outputDir = path.resolve('build/img');

async function procesarCarpeta(dirActual, dirDestino) {
  await fs.mkdir(dirDestino, { recursive: true });
  const entradas = await fs.readdir(dirActual, { withFileTypes: true });

  for (const entrada of entradas) {
    const rutaEntrada = path.join(dirActual, entrada.name);
    const rutaSalida = path.join(dirDestino, entrada.name);

    if (entrada.isDirectory()) {
      await procesarCarpeta(rutaEntrada, rutaSalida);
      continue;
    }

    const ext = path.extname(entrada.name).toLowerCase();
    if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;

    const baseName = entrada.name.slice(0, -ext.length);
    const imagen = sharp(rutaEntrada);

    // 1. Original optimizada (peso reducido)
    if (ext === '.jpg' || ext === '.jpeg') {
      await imagen.clone().jpeg({ quality: 75, mozjpeg: true }).toFile(rutaSalida);
    } else if (ext === '.png') {
      await imagen.clone().png({ quality: 75, compressionLevel: 9 }).toFile(rutaSalida);
    }

    // 2. Versión WebP
    await imagen.clone().webp({ quality: 75 }).toFile(path.join(dirDestino, `${baseName}.webp`));

    // 3. Versión AVIF (peso muy bajo)
    await imagen.clone().avif({ quality: 55, effort: 4 }).toFile(path.join(dirDestino, `${baseName}.avif`));
  }
}

await procesarCarpeta(inputDir, outputDir);
console.log('Imágenes procesadas en public/build');