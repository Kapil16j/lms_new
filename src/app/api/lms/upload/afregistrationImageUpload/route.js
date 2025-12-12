import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import { writeFile, mkdir } from 'fs/promises';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const dirYear = '2025'

    const regNo = formData.get('regNo');
    const photo = formData.get('photo');
    const signature = formData.get('signature');
    const tenthMarksheet = formData.get('tenthMarksheet');
    const intermediateMarksheet = formData.get('intermediateMarksheet');
    const graduationMarksheet = formData.get('graduationMarksheet');
    const pgDiploma = formData.get('pgDiploma');
    const postGraduation = formData.get('postGraduation');
    const casteCertificate = formData.get('casteCertificate');
    const affidavitIncome = formData.get('affidavitIncome');
    const passport = formData.get('passport');
    const nationalityDocument = formData.get('nationalityDocument');
    const otherDocument1 = formData.get('otherDocument1');
    const otherDocument2 = formData.get('otherDocument2');
    const otherDocument3 = formData.get('otherDocument3');

    const baseUploadDir = path.join(process.cwd(), `uploads/${dirYear}/afghanStudents`);
    
    const photoDir = path.join(baseUploadDir, 'photo');
    const signatureDir = path.join(baseUploadDir, 'signature');
    const documentsDir = path.join(baseUploadDir, 'documents');
    
    await mkdir(photoDir, { recursive: true });
    await mkdir(signatureDir, { recursive: true });
    await mkdir(documentsDir, { recursive: true });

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
        const regPrefix = regNo ? `${regNo}_` : '';
        const customName = `${regNo}_${fileType}_${timestamp}${fileExtension}`;
        console.log("customName??",customName)
        let uploadDir, relativePath;
        
        if (fileType === 'photo') {
          uploadDir = photoDir;
          relativePath = `/api/images/${dirYear}/afghanStudents/photo/${customName}`;
        } else if (fileType === 'signature') {
          uploadDir = signatureDir;
          relativePath = `/api/images/${dirYear}/afghanStudents/signature/${customName}`;
        } else {
          uploadDir = documentsDir;
          relativePath = `/api/images/${dirYear}/afghanStudents/documents/${customName}`;
        }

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

    if (tenthMarksheet) {
      const tenthMarksheetResult = await processFile(tenthMarksheet, 'tenthMarksheet');
      if (tenthMarksheetResult) {
        uploadedFiles.tenthMarksheet = tenthMarksheetResult;
      }
    }
    if (intermediateMarksheet) {
      const intermediateMarksheetResult = await processFile(intermediateMarksheet, 'intermediateMarksheet');
      if (intermediateMarksheetResult) {
        uploadedFiles.intermediateMarksheet = intermediateMarksheetResult;
      }
    }
    if (graduationMarksheet) {
      const graduationMarksheetResult = await processFile(graduationMarksheet, 'graduationMarksheet');
      if (graduationMarksheetResult) {
        uploadedFiles.graduationMarksheet = graduationMarksheetResult;
      }
    }
    if (pgDiploma) {
      const pgDiplomaResult = await processFile(pgDiploma, 'pgDiploma');
      if (pgDiplomaResult) {
        uploadedFiles.pgDiploma = pgDiplomaResult;
      }
    }
    if (postGraduation) {
      const postGraduationResult = await processFile(postGraduation, 'postGraduation');
      if (postGraduationResult) {
        uploadedFiles.postGraduation = postGraduationResult;
      }
    }
    if (casteCertificate) {
      const casteCertificateResult = await processFile(casteCertificate, 'casteCertificate');
      if (casteCertificateResult) {
        uploadedFiles.casteCertificate = casteCertificateResult;
      }
    }
    if (affidavitIncome) {
      const affidavitIncomeResult = await processFile(affidavitIncome, 'affidavitIncome');
      if (affidavitIncomeResult) {
        uploadedFiles.affidavitIncome = affidavitIncomeResult;
      }
    }
    if (passport) {
      const passportResult = await processFile(passport, 'passport');
      if (passportResult) {
        uploadedFiles.passport = passportResult;
      }
    }
    if (nationalityDocument) {
      const nationalityDocumentResult = await processFile(nationalityDocument, 'nationalityDocument');
      if (nationalityDocumentResult) {
        uploadedFiles.nationalityDocument = nationalityDocumentResult;
      }
    }
    if (otherDocument1) {
      const otherDocument1Result = await processFile(otherDocument1, 'otherDocument1');
      if (otherDocument1Result) {
        uploadedFiles.otherDocument1 = otherDocument1Result;
      }
    }
    if (otherDocument2) {
      const otherDocument2Result = await processFile(otherDocument2, 'otherDocument2');
      if (otherDocument2Result) {
        uploadedFiles.otherDocument2 = otherDocument2Result;
      }
    }
    if (otherDocument3) {
      const otherDocument3Result = await processFile(otherDocument3, 'otherDocument3');
      if (otherDocument3Result) {
        uploadedFiles.otherDocument3 = otherDocument3Result;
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

