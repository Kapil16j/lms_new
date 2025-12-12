
// import fs from 'fs';
// import path from 'path';
// import { NextResponse } from 'next/server';

// export async function GET(request, { params }) {
//   try {
//     const resolvedParams = await params;
//     const pathValue = resolvedParams?.path;
//     const segments = Array.isArray(pathValue) ? pathValue : [pathValue];
//     const imagePath = path.join(process.cwd(), 'uploads', ...segments);

//     console.log("imagePath:", imagePath);

//     if (!fs.existsSync(imagePath)) {
//       return NextResponse.json({ error: 'Not found' }, { status: 404 });
//     }

//     const image = fs.readFileSync(imagePath);
//     const ext = path.extname(imagePath).toLowerCase(); 
//     // console.log(fs.readFileSync(imagePath))

//     console.log("ext???", ext)

//     const contentType =
//       ext === '.png' ? 'image/png' :
//         ext === '.gif' ? 'image/gif' :
//           ext === '.webp' ? 'image/webp' :
//             ext === '.svg' ? 'image/svg+xml' :
//               ext === '.pdf' ? 'application/pdf' :
//                 'image/jpeg';

//     return new Response(image, {
//       headers: {
//         'Content-Type': contentType,
//         'Content-Disposition': 'inline',
//         'Cache-Control': 'public, max-age=31536000',
//       },
//     });
//   } catch (error) {
//     console.log("GET /api/images error:", error);
//     return NextResponse.json({ error: 'Server error' }, { status: 500 });
//   }
// }




import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const pathValue = resolvedParams?.path;
    const segments = Array.isArray(pathValue) ? pathValue : [pathValue];
    const imagePath = path.join(process.cwd(), 'uploads', ...segments);

    console.log("imagePath:", imagePath);

    if (!fs.existsSync(imagePath)) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const image = fs.readFileSync(imagePath);
    const ext = path.extname(imagePath).toLowerCase();

    console.log("ext???", ext)

    const contentType =
      ext === '.png' ? 'image/png' :
        ext === '.gif' ? 'image/gif' :
          ext === '.webp' ? 'image/webp' :
            ext === '.svg' ? 'image/svg+xml' :
              ext === '.pdf' ? 'application/pdf' :
                ext === '.ppt' ? 'application/vnd.ms-powerpoint' :
                  ext === '.pptx' ? 'application/vnd.openxmlformats-officedocument.presentationml.presentation' :
                    'image/jpeg';

    return new Response(image, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': 'inline',
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (error) {
    console.log("GET /api/images error:", error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}