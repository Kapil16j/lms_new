import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { sendEmail } from '../../../lib/email';

export async function POST(request) {
    try {
        const { username ,resetUrl,email} = await request.json();

        if (!username) {
            return NextResponse.json(
                { success: false, message: 'Username is required' },
                { status: 400 }
            );
        }

        // const currentDomain = `${request.headers.get('x-forwarded-proto') || 'http'}://${request.headers.get('host')}`;
        
        // Create a payload that includes both username and timestamp
        // const tokenPayload = {
        //     username: username,
        //     timestamp: Date.now(),
        //     random: crypto.randomBytes(16).toString('hex')
        // };

        // const payloadString = JSON.stringify(tokenPayload);
        // const resetToken = Buffer.from(payloadString).toString('base64');
        // const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        // const tokenExpiry = new Date();
        // tokenExpiry.setHours(tokenExpiry.getHours() + 1);

        // Create reset URL with the token (username is now embedded in the token)
        // const resetUrl = `${currentDomain}/reset-password?token=${resetToken}`;

        // TODO: Get user's email from database
        // const userEmail = user.email;
        const userEmail = email;

        const htmlTemplate = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #007A7A;">Password Reset Request</h2>
                <p>Hello,</p>
                <p>You have requested to reset your password for your LMS account with username: <strong>${username}</strong></p>
                <p>Please click the link below to reset your password:</p>
                <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #007A7A; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">Reset Password</a>
                <p>This link will expire in 1 hour.</p>
                <p>If you did not request this password reset, please ignore this email.</p>
                <br>
                <p>Best regards,<br>LMS Team</p>
            </div>
        `;

        const textMessage = `
                    Password Reset Request

                    Hello,

                    You have requested to reset your password for your LMS account with username: ${username}

                    Please visit the following link to reset your password:
                    ${resetUrl}

                    This link will expire in 1 hour.

                    If you did not request this password reset, please ignore this email.

                    Best regards,
                    LMS Team
        `.trim();

       
        const result = await sendEmail({
            to: userEmail,
            subject: 'Password Reset Request - LMS',
            text: textMessage,
            html: htmlTemplate,
        });

        return NextResponse.json({
            success: true,
            message: 'Password reset link sent to your email'
        });

    } catch (error) {
        console.error('Forgot password error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal server error' },
            { status: 500 }
        );
    }
}