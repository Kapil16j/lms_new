import { sendEmail } from '../../../lib/email';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { to, subject, message, regNo, password, data } = body;

        // Basic validation
        if (!to || !subject || (!message)) {
            return NextResponse.json(
                { error: 'Missing required fields: to, subject, and message/html' },
                { status: 400 }
            );
        }

        const currentDomain = `${request.headers.get('x-forwarded-proto') || 'http'}://${request.headers.get('host')}`;
        const loginUrl = `${currentDomain}/lms/login`;

        const htmlTemp = `
                <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 20px auto; border: 1px solid #ddd; border-radius: 8px;">
                    <div style="background: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                        <h2 style="margin: 0;">Registration Successful!</h2>
                    </div>
                    
                    <div style="padding: 20px;">
                        <p>Hello <strong>${data?.studentName || 'User'}</strong>,</p>
                        <p>Thank you for registering with us! Here are your login details:</p>
                        
                        <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;">
                            <p style="margin: 5px 0;"><strong>Registration Number:</strong> ${data?.regNo}</p>
                            <p style="margin: 5px 0;"><strong>Password:</strong> ${data?.password}</p>
                        </div>
                        
                        <div style="background: #fff3cd; padding: 10px; border-radius: 5px; border-left: 4px solid #ffc107; margin: 15px 0;">
                            <p style="margin: 0; font-size: 14px;">⚠️ Please keep these credentials safe and secure.</p>
                        </div>
                        
                        <!-- Login Button -->
                        <div style="text-align: center; margin: 25px 0;">
                            <a href="${loginUrl}" style="
                                display: inline-block; 
                                background-color: #4CAF50; 
                                color: white; 
                                padding: 12px 30px; 
                                text-decoration: none; 
                                border-radius: 5px; 
                                font-weight: bold; 
                                font-size: 16px;
                                border: 2px solid #4CAF50;
                                transition: background-color 0.3s ease;
                            " onmouseover="this.style.backgroundColor='#45a049'" onmouseout="this.style.backgroundColor='#4CAF50'">
                                🔐 Login Now
                            </a>
                        </div>
                        
                        <p style="text-align: center; font-size: 14px; color: #666; margin-top: 15px;">
                            Or copy this link: <a href="${loginUrl}" style="color: #4CAF50;">${loginUrl}</a>
                        </p>
                                                    
                        <p>Best regards,<br><strong>Team</strong></p>
                    </div>
                    
                    <div style="background: #f8f9fa; padding: 15px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; color: #666;">
                        <p style="margin: 0;">If you have any questions, please contact our support team.</p>
                    </div>
                </div>
                        `

        const result = await sendEmail({
            to,
            subject,
            text: message,
            html: htmlTemp || message.replace(/\n/g, '<br>'),
        });

        if (result.success) {
            return NextResponse.json({
                message: 'Email sent successfully',
                messageId: result.messageId
            });
        } else {
            return NextResponse.json(
                { error: 'Failed to send email', details: result.error },
                { status: 500 }
            );
        }
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}