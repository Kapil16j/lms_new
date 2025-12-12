import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import { writeFile, mkdir } from 'fs/promises';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const dirYear = '2025'

    const mcpuser = formData.get("name");
    const photo = formData.get('photo');
    const signature = formData.get('signature');

    const uploadDir = path.join(process.cwd(), `uploads/${dirYear}/teacherImage`);
    
    await mkdir(uploadDir, { recursive: true });

    const uploadedFiles = {};
    const processFile = async (file, fileType) => {
      if (file && file.size > 0) {
        const fileExtension = path.extname(file.name);
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        const timestamp = `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
        
        const customName = `${mcpuser}_${fileType}_${timestamp}${fileExtension}`;

        const relativePath = `/api/images/${dirYear}/teacherImage/${customName}`;
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uploadPath = path.join(uploadDir, customName);
        await writeFile(uploadPath, buffer);

        return {
          filename: customName,
          originalName: file.name,
          size: file.size,
          path: relativePath,
          type: fileType
        };
      }
      return null;
    };

    if (photo) {
      const photoResult = await processFile(photo, 'photo');
      if (photoResult) {
        uploadedFiles.photo = photoResult;
      }
    }

    if (signature) {
      const signatureResult = await processFile(signature, 'signature');
      if (signatureResult) {
        uploadedFiles.signature = signatureResult;
      }
    }

    return NextResponse.json({
      message: 'Files uploaded successfully',
      files: uploadedFiles,
      totalFiles: Object.keys(uploadedFiles).length
    });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: error }, { status: 500 });
  }
}