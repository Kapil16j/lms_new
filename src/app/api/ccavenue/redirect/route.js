import { NextResponse } from 'next/server';
import crypto from 'crypto';

const workingKey = 'A1B2C3D4E5F60708I9J0K1L2M3N4O5P6';
const accessCode = 'AVHV94EC65BX56VHXB';
const merchantId = '123456';

const redirectUrl = 'https://yourdomain.com/payment/response';
const cancelUrl = 'https://yourdomain.com/payment/cancel';

function encrypt(plainText, key) {
  const m = crypto.createHash('md5');
  m.update(key);
  const keyMd5 = m.digest();
  const iv = keyMd5.slice(0, 16);
  const cipher = crypto.createCipheriv('aes-128-cbc', keyMd5, iv);
  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

export async function POST(req) {
  const body = await req.json();
  const { amount, order_id, billing_name, billing_email } = body;

  const formData = {
    merchant_id: merchantId,
    order_id,
    currency: 'INR',
    amount,
    redirect_url: redirectUrl,
    cancel_url: cancelUrl,
    language: 'EN',
    billing_name,
    billing_email,
    billing_tel: '9999999999',
    billing_address: 'Test Address',
    billing_city: 'Mumbai',
    billing_state: 'Maharashtra',
    billing_zip: '400001',
    billing_country: 'India',
  };

  const formBody = new URLSearchParams(formData).toString();
  const encRequest = encrypt(formBody, workingKey);

  return NextResponse.json({
    encRequest,
    accessCode,
    ccavenueUrl: 'https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction',
  });
}
