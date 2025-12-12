import { NextResponse } from 'next/server';
import crypto from 'crypto';

const workingKey = 'A1B2C3D4E5F60708I9J0K1L2M3N4O5P6';

function decrypt(encText, key) {
  const m = crypto.createHash('md5');
  m.update(key);
  const keyMd5 = m.digest();
  const iv = keyMd5.slice(0, 16);
  const decipher = crypto.createDecipheriv('aes-128-cbc', keyMd5, iv);
  let decoded = decipher.update(encText, 'hex', 'utf8');
  decoded += decipher.final('utf8');
  return decoded;
}

export async function POST(req) {
  const formData = await req.formData();
  const encResp = formData.get('encResp');

  if (!encResp) {
    return NextResponse.json({ error: 'Missing encResp' }, { status: 400 });
  }

  const decrypted = decrypt(encResp, workingKey);
  const result = Object.fromEntries(new URLSearchParams(decrypted));

  console.log('CCAvenue Response:', result);

  return NextResponse.redirect('https://yourdomain.com/thank-you');
}
