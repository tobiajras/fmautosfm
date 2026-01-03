import { NextRequest, NextResponse } from 'next/server';

/**
 * API Route para optimizar PDFs usando API externa gratuita
 * Usa PDF24 API que es gratuita y no requiere API key
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file || file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'Archivo PDF requerido' },
        { status: 400 }
      );
    }

    // Límite de tamaño: 50MB
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'El archivo es demasiado grande (máx. 50MB)' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    
    // Usar API gratuita de compresión
    // PDF24 ofrece compresión gratuita sin API key
    try {
      // Usar form-data package y convertir el stream a buffer
      const FormDataModule = await import('form-data');
      const FormData = FormDataModule.default || FormDataModule;
      const formDataAPI = new FormData();
      formDataAPI.append('files', Buffer.from(arrayBuffer), {
        filename: file.name,
        contentType: 'application/pdf',
      });
      formDataAPI.append('compressionLevel', 'recommended');
      
      // Convertir form-data stream a buffer
      const formDataBuffer = await new Promise<Buffer>((resolve, reject) => {
        const chunks: Buffer[] = [];
        formDataAPI.on('data', (chunk: Buffer) => chunks.push(chunk));
        formDataAPI.on('end', () => resolve(Buffer.concat(chunks)));
        formDataAPI.on('error', reject);
        formDataAPI.resume();
      });
      
      const headers = formDataAPI.getHeaders() as Record<string, string>;
      
      const response = await fetch('https://api.pdf24.org/v1/compress', {
        method: 'POST',
        body: formDataBuffer,
        headers: headers,
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const result = await response.arrayBuffer();
      const optimizedBuffer = Buffer.from(result);
      
      return new NextResponse(optimizedBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${file.name.replace(/\.pdf$/i, '_optimized.pdf')}"`,
        },
      });
    } catch (apiError) {
      console.error('Error con API externa:', apiError);
      
      // Fallback: compresión básica local
      const { PDFDocument } = await import('pdf-lib');
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pdfBytes = await pdfDoc.save({
        useObjectStreams: true,
        addDefaultPage: false,
      });
      
      return new NextResponse(Buffer.from(pdfBytes), {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${file.name.replace(/\.pdf$/i, '_optimized.pdf')}"`,
        },
      });
    }
  } catch (error) {
    console.error('Error al optimizar PDF:', error);
    return NextResponse.json(
      { error: 'Error al optimizar el PDF' },
      { status: 500 }
    );
  }
}

