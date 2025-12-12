import { NextRequest, NextResponse } from 'next/server';

export async function GET(request) {
  // Get IP from request headers
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(/, /)[0] : request.ip;
  
  // Get additional client info
  const userAgent = request.headers.get('user-agent');
  const host = request.headers.get('host');

  return NextResponse.json({
    ip: ip,
    userAgent: userAgent,
    host: host,
    timestamp: new Date().toISOString(),
  });
}