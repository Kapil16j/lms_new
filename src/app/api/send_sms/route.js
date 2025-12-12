import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { mobileNumbers, regNo, password, type } = body;

        // Basic validation
        if (!mobileNumbers) {
            return NextResponse.json(
                { error: 'Missing required fields: mobileNumbers, message' },
                { status: 400 }
            );
        }


        let smsData

        if (type == 'latefeemsg') {

            smsData = {
                SenderId: "DDEGJU",
                Message: `The last date FOR submission of 1st instalment without late fee is ${`20 sept 2025`} CDOE GJUS&T, Hisar`,
                MobileNumbers: mobileNumbers,
                ApiKey: "501974",
                ClientId: "ddegju"
            };

        } else {
            smsData = {
                SenderId: "DDEGJU",
                Message: `Applicant, Please note your USER ID : ${regNo} and PASSWORD : ${password} GJUST Hisar`,
                MobileNumbers: mobileNumbers,
                ApiKey: "501974",
                ClientId: "ddegju"
            };

        }

        const response = await fetch('https://api.smslane.com/api/v2/SendSMS', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(smsData)
        });

        const result = await response.json();

        if (response.ok) {
            return NextResponse.json({
                message: 'SMS sent successfully',
                result: result
            });
        } else {
            return NextResponse.json(
                { error: 'Failed to send SMS', details: result },
                { status: response.status }
            );
        }
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Internal server error', details: error.message },
            { status: 500 }
        );
    }
}