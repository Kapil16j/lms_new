
import JSZip from "jszip";
import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";

// Simulated DB call for multiple users
async function getMultipleUserFiles() {
  // In real case, fetch from DB
  return [
    {
      email: "user1@example.com",
      files: [
        { type: "photo", path: `/uploads/2025/photo/2510010092_20250701094526_photo.jpg` },
        { type: "signature", path: `/uploads/2025/signature/2510010089_20250630162310_signature.jpeg` },
      ],
    },
    {
      email: "user2@example.com",
      files: [
        { type: "photo", path: `/uploads/2025/photo/2510010093_20250702094526_photo.jpg` },
        { type: "signature", path: `/uploads/2025/signature/2510010090_20250701021908_signature.jpeg` },
        { type: "document", path: `/uploads/2025/documents/2510010094_20250702120000_doc.pdf` },
      ],
    },
    {
      email: "user3@example.com",
      files: [
        { type: "photo", path: `/uploads/2025/photo/87844846464_photo_2025-07-08_12-17-04.jpeg` },
      ],
    },
  ];
}

// Get specific users by email array
async function getUsersByEmails(emails) {
  const allUsers = await getMultipleUserFiles();
  return allUsers.filter(user => emails.includes(user.email));
}

// GET method - handles query params as before
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const emailsParam = searchParams.get("emails"); 
  const downloadAll = searchParams.get("all") === "true";

  let usersData;

  if (downloadAll) {
    usersData = await getMultipleUserFiles();
  } else if (emailsParam) {
    const emails = emailsParam.split(",").map(email => email.trim());
    usersData = await getUsersByEmails(emails);
  } else {
    usersData = await getMultipleUserFiles();
  }

  return await generateZipResponse(usersData);
}

// POST method - handles user data array directly in request body
export async function POST(req) {
  try {
    const body = await req.json();
    const { usersData } = body;

    if (!usersData || !Array.isArray(usersData) || usersData.length === 0) {
      return new NextResponse("Please provide usersData array with user email and files", {
        status: 400
      });
    }

    const isValidStructure = usersData.every(user =>
      user.email &&
      Array.isArray(user.files) &&
      user.files.every(file => file.type && file.path)
    );
    // console.log("usersData2", usersData)
    if (!isValidStructure) {
      return new NextResponse("Invalid usersData structure. Each user must have email and files array", {
        status: 400
      });
    }

    return await generateZipResponse(usersData);
  } catch (error) {
    console.error("Error processing request:", error);
    return new NextResponse("Invalid request body", { status: 400 });
  }
}

// Shared function to generate zip response
async function generateZipResponse(usersData) {
  if (!usersData || usersData.length === 0) {
    return new NextResponse("No users found", { status: 404 });
  }
  const zip = new JSZip();

  // Process each user
  for (const userData of usersData) {
    const emailFolder = zip.folder(userData.email);

    // Loop through user files
    for (const file of userData.files) {
    //   console.log("userDatafile????", file, file.path)

      let filePath;
      if (file.type == 'photo') {
        filePath = `/uploads/2025/afghanStudents/photo/${file.path}`
      } else if (file.type == 'signature') {
        filePath = `/uploads/2025/afghanStudents/signature/${file.path}`
      } else if (file.type == 'passport') {
        filePath = `/uploads/2025/afghanStudents/documents/${file.path}`
      } else if (file.type == 'nationalityId') {
        filePath = `/uploads/2025/afghanStudents/documents/${file.path}`
      }

    //   console.log("filePath???", filePath)
      const absPath = path.join(process.cwd(), filePath);
    //   console.log("absPath???", absPath)
      try {
        const fileBuffer = await fs.readFile(absPath);

        // Add file to the user's folder with type prefix
        // const fileName = `${file.type}${path.extname(file.path)}`;
        // emailFolder?.file(fileName, fileBuffer);

        let fileName;
        const fileExtension = path.extname(file.path);

        switch (file.type) {
          case 'photo':
            fileName = `profile_photo${fileExtension}`;
            break;
          case 'nationalityId':
            fileName = `id_proof${fileExtension}`;
            break;
          case 'passport':
            fileName = `passport_copy${fileExtension}`;
            break;
          case 'signature':
            fileName = `signature${fileExtension}`;
            break;
          default:
            fileName = `${file.type}${fileExtension}`;
        }

        // Add file to the user's folder with custom name
        emailFolder?.file(fileName, fileBuffer);

        console.log(`Added file: ${userData.email}/${fileName}`);
      } catch (err) {
        console.error(`Error reading file ${absPath} for user ${userData.email}:`, err);

        // // Optionally add an error file to indicate missing file
        // emailFolder?.file(`ERROR_${file.type}.txt`, 
        //   `Failed to read file: ${file.path}\nError: ${err.message}`);
      }
    }
  }

  const zipBuffer = await zip.generateAsync({ type: "nodebuffer" });

  // Generate filename based on what was downloaded
  let filename;
  if (usersData.length === 1) {
    filename = `${usersData[0].email}.zip`;
  } else {
    filename = `multiple_users_${new Date().toISOString().slice(0, 10)}.zip`;
  }

  return new NextResponse(zipBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename=${filename}`,
    },
  });
}