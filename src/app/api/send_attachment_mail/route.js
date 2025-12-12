import { sendEmail } from '../../../lib/email';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { to, subject, message, regNo, password, data, attachments, type } = body;

        if (!to || !subject || (!message)) {
            return NextResponse.json(
                { error: 'Missing required fields: to, subject, and message/html' },
                { status: 400 }
            );
        }

        const currentDomain = `${request.headers.get('x-forwarded-proto') || 'http'}://${request.headers.get('host')}`;
        const loginUrl = `${currentDomain}/lms/login`;
        const loginUrls = `https://lms.ddegjust.ac.in/lms/login`;

        // Default HTML template for regular messages
        let htmlTemp = `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>CDOE - Application Notice</title>
                </head>
                <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
                    <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0; padding: 20px; background-color: #f5f5f5;">
                        <tr>
                            <td align="center">
                                <table role="presentation" style="width: 100%; max-width: 800px; border-collapse: collapse; background-color: white; border: 2px solid #ccc; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                                    <!-- Header -->
                                    <tr>
                                        <td >
                                        <div class="header">
                                                <img src="https://lms.ddegjust.ac.in/main/Banner2.png" alt="University Header" style="width: 100%; height: auto; max-height: 200px; object-fit: contain;">
                                            </div>
                                        </td>
                                    </tr>
                                    
                                    <!-- Content -->
                                    <tr>
                                        <td style="padding: 30px; line-height: 1.6; color: #333; text-align: left;">
                                            <div style="font-weight: bold; margin-bottom: 20px;">
                                                Dear Applicant,
                                            </div>

                                            <div style="margin-bottom: 20px; text-align: justify;">
                                                We acknowledge that you have successfully submitted your application through the <strong>iLearn</strong> portal to pursue 
                                                <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.programCode} - ${data?.programName}</span>, 
                                                offered by the <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE) at Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</span>
                                            </div>

                                            <div style="margin: 20px 0; text-align: justify;">
                                                Upon review of your application, we have identified certain deficiencies that require your immediate attention to ensure the successful processing of your admission request.
                                            </div>

                                            <div style="color: #d32f2f; font-weight: bold; margin: 20px 0; font-size: 16px; background-color: #ffebee; padding: 15px; border-left: 4px solid #d32f2f;">
                                                <strong>ACTION REQUIRED:</strong><br>
                                                Please complete your academic details under the <strong>"EDUCATIONAL QUALIFICATION"</strong> section in your Application Form.<br><br>
                                              
                                            </div>

                                            <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                <strong>How to Access Your Application:</strong><br>
                                                Please login to your account using your Registration Number and Password at: 
                                                <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                <br><br>
                                                <strong>Your Registration Number:</strong> ${regNo || '[Your Registration Number]'}
                                                <strong>Your Password:</strong> ${password || '[Your Password ]'}
                                            </div>

                                            <div style="margin: 20px 0; text-align: justify; color: #e65100; font-weight: bold; background-color: #fff3e0; padding: 15px; border-left: 4px solid #ff9800;">
                                                <strong>IMPORTANT DEADLINE:</strong><br>
                                                Please rectify the above-mentioned deficiencies before 
                                                <span style="color: #d84315; background-color: #ffccbc; padding: 2px 6px; border-radius: 3px;">20th September 2025</span>. 
                                                Failure to comply with this deadline may result in the rejection of your application.
                                            </div>

                                            <div style="margin: 30px 0 20px 0; text-align: justify;">
                                                We appreciate your prompt attention to this matter and look forward to processing your application upon completion of the required information.
                                            </div>

                                            <div style="margin-top: 40px;">
                                                <div style="font-weight: bold;">Best Regards,</div>
                                                <div style="margin-top: 10px;">
                                                    <div style="font-weight: bold; color: #1976d2;">Admissions Office</div>
                                                    <div style="font-weight: bold;">Centre for Distance and Online Education (CDOE)</div>
                                                    <div style="margin-top: 5px;">
                                                        Guru Jambheshwar University of Science & Technology<br>
                                                        Hisar (Haryana) India
                                                    </div>
                                                </div>
                                            </div>

                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </body>
                </html>
        `;

        // Late fee message template
        if (type === 'latefeemsg') {
            htmlTemp = `
                            <!DOCTYPE html>
                            <html lang="en">
                            <head>
                                <meta charset="UTF-8">
                                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                                <title>CDOE - Fee Payment Notice</title>
                            </head>
                            <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
                                <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0; padding: 20px; background-color: #f5f5f5;">
                                    <tr>
                                        <td align="center">
                                            <table role="presentation" style="width: 100%; max-width: 800px; border-collapse: collapse; background-color: white; border: 2px solid #ccc; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                                                <!-- Header -->
                                                <tr>
                                                    <td >
                                                    <div class="header">
                                                            <img src="https://lms.ddegjust.ac.in/main/Banner2.png" alt="University Header" style="width: 100%; height: auto; max-height: 200px; object-fit: contain;">
                                                        </div>
                                                    </td>
                                                </tr>
                                                
                                                <!-- Content -->
                                                <tr>
                                                    <td style="padding: 30px; line-height: 1.6; color: #333; text-align: left;">
                                                        <div style="font-weight: bold; margin-bottom: 20px;">
                                                            Dear Student,
                                                        </div>

                                                        <div style="margin-bottom: 20px; text-align: justify;">
                                                            This is to inform you regarding the fee payment for your enrollment in 
                                                            <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.programCode} - ${data?.programName}</span>, 
                                                            offered by the <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE) at Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</span>
                                                        </div>

                                                        <div style="color: #d32f2f; font-weight: bold; margin: 20px 0; font-size: 16px; background-color: #ffebee; padding: 15px; border-left: 4px solid #d32f2f;">
                                                            <strong>URGENT FEE PAYMENT NOTICE:</strong><br>
                                                            The last date for submission of installment without late fee is <strong>20th September 2025</strong>.<br><br>
                                                            Please ensure your fee payment is completed before the deadline to avoid late fee charges.
                                                        </div>

                                                        <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                            <strong>How to Make Payment:</strong><br>
                                                            Please login to your account using your Registration Number and Password at: 
                                                            <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                            <br><br>
                                                            <strong>Your Registration Number:</strong> ${regNo || '[Your Registration Number]'}
                                                            <br>
                                                            <strong>Your Password:</strong> ${password || '[Your Password]'}
                                                        </div>

                                                        <div style="margin: 20px 0; text-align: justify; color: #e65100; font-weight: bold; background-color: #fff3e0; padding: 15px; border-left: 4px solid #ff9800;">
                                                            <strong>IMPORTANT DEADLINE:</strong><br>
                                                            Fee installment must be paid by 
                                                            <span style="color: #d84315; background-color: #ffccbc; padding: 2px 6px; border-radius: 3px;">20th September 2025</span> 
                                                            to avoid late fee charges.
                                                        </div>

                                                    

                                                        <div style="margin: 30px 0 20px 0; text-align: justify;">
                                                            We appreciate your prompt attention to this fee payment notice. Please ensure timely payment to continue your academic journey without any interruption.
                                                        </div>

                                                        <div style="margin-top: 40px;">
                                                            <div style="font-weight: bold;">Best Regards,</div>
                                                            <div style="margin-top: 10px;">
                                                                <div style="font-weight: bold; color: #1976d2;">Fee Section</div>
                                                                <div style="font-weight: bold;">Centre for Distance and Online Education (CDOE)</div>
                                                                <div style="margin-top: 5px;">
                                                                    Guru Jambheshwar University of Science & Technology<br>
                                                                    Hisar (Haryana) India
                                                                </div>
                                                            </div>
                                                        </div>

                                                    </td>
                                                </tr>
                                            </table>
                                        </td>
                                    </tr>
                                </table>
                            </body>
                            </html>
                        `;
        }

        if (type === 'formnotlocked') {
            htmlTemp = `
                        <!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1.0">
                            <title>CDOE - Please Lock Your Application Form</title>
                        </head>
                        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin: 0; padding: 20px; background-color: #f5f5f5;">
                                <tr>
                                    <td align="center">
                                        <table role="presentation" style="width: 100%; max-width: 800px; border-collapse: collapse; background-color: white; border: 2px solid #ccc; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
                                            <!-- Header -->
                                            <tr>
                                                <td>
                                                    <div class="header">
                                                        <img src="https://lms.ddegjust.ac.in/main/Banner2.png" alt="University Header" style="width: 100%; height: auto; max-height: 200px; object-fit: contain;">
                                                    </div>
                                                </td>
                                            </tr>
                                            
                                            <!-- Content -->
                                            <tr>
                                                <td style="padding: 30px; line-height: 1.6; color: #333; text-align: left;">
                                                    <div style="font-weight: bold; margin-bottom: 20px;">
                                                        Dear Applicant,
                                                    </div>

                                                    <div style="margin-bottom: 20px; text-align: justify;">
                                                        We notice that you have started your application for 
                                                        <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.programCode} - ${data?.programName}</span>, 
                                                        offered by the <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE) at Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</span>
                                                    </div>

                                                    <div style="color: #d32f2f; font-weight: bold; margin: 20px 0; font-size: 16px; background-color: #ffebee; padding: 15px; border-left: 4px solid #d32f2f;">
                                                        <strong>ACTION REQUIRED - FORM NOT LOCKED:</strong><br>
                                                        Your application form is currently open and has not been locked yet. Please review all the information you have entered and lock your application form to proceed with the submission process.
                                                    </div>

                                                
                                                    <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                        <strong>How to Access Your Application:</strong><br>
                                                        Please login to your account using your Registration Number and Password at: 
                                                        <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                        <br><br>
                                                        <strong>Your Registration Number:</strong> ${regNo || '[Your Registration Number]'}
                                                        <br>
                                                        <strong>Your Password:</strong> ${password || '[Your Password]'}
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 15px; background-color: #fff3cd; border-left: 4px solid #ff9800;">
                                                        <strong>Important Steps:</strong><br>
                                                        1. Login to your application portal<br>
                                                        2. Review all entered information carefully<br>
                                                        3. Make any necessary corrections<br>
                                                        4. Click on "Lock Form" button to secure your application<br>
                                                        5. After locking, you will be able to submit your application
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 15px; background-color: #e8f5e9; border-left: 4px solid #4caf50;">
                                                        <strong>Need Help?</strong><br>
                                                        If you are facing any technical difficulties or have questions about locking your application, please contact our support team.
                                                    </div>

                                                    <div style="margin: 30px 0 20px 0; text-align: justify;">
                                                        We encourage you to lock and submit your application at the earliest to ensure timely processing of your admission request.
                                                    </div>

                                                    <div style="margin-top: 40px;">
                                                        <div style="font-weight: bold;">Best Regards,</div>
                                                        <div style="margin-top: 10px;">
                                                            <div style="font-weight: bold; color: #1976d2;">Admissions Office</div>
                                                            <div style="font-weight: bold;">Centre for Distance and Online Education (CDOE)</div>
                                                            <div style="margin-top: 5px;">
                                                                Guru Jambheshwar University of Science & Technology<br>
                                                                Hisar (Haryana) India
                                                            </div>
                                                        </div>
                                                    </div>

                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </body>
                        </html>
                        `;
        }

        const result = await sendEmail({
            to,
            subject,
            text: message,
            html: htmlTemp || message.replace(/\n/g, '<br>'),
            attachments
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