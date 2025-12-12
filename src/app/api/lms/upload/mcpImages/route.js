

import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import { writeFile, mkdir } from 'fs/promises';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const dirYear = '2025'

    const mcpuser = formData.get('mcpuser');
    const photo = formData.get('photo');
    const signature = formData.get('signature');
    const aadhaar = formData.get('aadhaar');
    const pan = formData.get('pan');
    const document = formData.get('document');

    const uploadDir = path.join(process.cwd(), `uploads/${dirYear}/mcpimage`);
    
    await mkdir(uploadDir, { recursive: true });

    const uploadedFiles = {};
    const processFile = async (file, fileType) => {
      if (file && file.size > 0) {
        // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        // const fileExtension = path.extname(file.name);
        // const baseName = path.basename(file.name, fileExtension);
      
        // const dateTime = new Date().toISOString().replace(/[-:T.]/g, '').slice(0, 14); 
        // const customName = `${mcpuser}_${dateTime}_${fileType}${fileExtension}`;


        //      const fileExtension = path.extname(file.name);
        
        // Create timestamp in Y-m-d H:i:s format\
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
          //  const customName = `${mcpuser}_${dateTime}_${fileType}${fileExtension}`;

        const relativePath = `/api/images/${dirYear}/mcpimage/${customName}`;
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Save file to uploads/mcpimage directory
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

    // Process photo file
    if (photo) {
      const photoResult = await processFile(photo, 'photo');
      if (photoResult) {
        uploadedFiles.photo = photoResult;
      }
    }

    // Process signature file
    if (signature) {
      const signatureResult = await processFile(signature, 'signature');
      if (signatureResult) {
        uploadedFiles.signature = signatureResult;
      }
    }

    // Process aadhaar file
    if (aadhaar) {
      const aadhaarResult = await processFile(aadhaar, 'aadhaar');
      if (aadhaarResult) {
        uploadedFiles.aadhaar = aadhaarResult;
      }
    }

    // Process pan file
    if (pan) {
      const panResult = await processFile(pan, 'pan');
      if (panResult) {
        uploadedFiles.pan = panResult;
      }
    }

    // Process document file
    if (document) {
      const documentResult = await processFile(document, 'document');
      if (documentResult) {
        uploadedFiles.document = documentResult;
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