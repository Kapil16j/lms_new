


import { sendEmail } from '../../../lib/email';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { to, subject, message, regNo, password, data, type, attachments = null } = body;

        if (!to || !subject || (!message)) {
            return NextResponse.json(
                { error: 'Missing required fields: to, subject, and message/html' },
                { status: 400 }
            );
        }

        const currentDomain = `${request.headers.get('x-forwarded-proto') || 'http'}://${request.headers.get('host')}`;
        const loginUrl = `${currentDomain}/lms/login`;
        const loginUrls = `https://lms.ddegjust.ac.in/lms/login`;

        let htmlTemp = '';

        if (type === "not_verified_mail") {
            htmlTemp = `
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
                                        <td>
                                            <div class="header">
                                                <img src="https://lms.ddegjust.ac.in/main/Banner2.png" alt="University Header" style="width: 100%; height: auto; max-height: 200px; object-fit: contain;">
                                            </div>
                                        </td>
                                    </tr>
                                    
                                    <!-- Content -->
                                    <tr>
                                        <td style="padding: 30px; line-height: 1.6; color: #333;">
                                            <div style="font-weight: bold; margin-bottom: 20px;">
                                                Dear Applicant,
                                            </div>

                                            <div style="margin-bottom: 20px;">
                                                This is for the information that you have applied from iLearn portal to pursue 
                                                <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.programCode} - ${data?.programName}</span>, 
                                                from <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE) at Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</span>
                                            </div>

                                            <div style="margin: 20px 0; text-align: justify;">
                                                You are requested to remove the following anomalies so that your application can be further processed for the program.
                                            </div>

                                            <div style="color: #d32f2f; font-weight: bold; margin: 20px 0; font-size: 16px;">
                                                ${data?.discrepencyReason || ''}
                                            </div>

                                             <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                <strong>How to Access Your Application:</strong><br>
                                                Please login to your account using your Registration Number and Password at: 
                                                <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                <br><br>
                                                <strong>Your Registration Number:</strong> ${regNo || '[Your Registration Number]'}
                                                <strong>Your Password:</strong> ${password || '[Your Password ]'}
                                            </div>

                                            <div style="margin: 20px 0; text-align: justify;">
                                                If you fail to remove the above anomaly before 
                                                <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.deadline || '<<DATE>>'}</span>, 
                                                your application will be considered rejected.
                                            </div>

                                            <div style="margin-top: 30px;">
                                                <div style="font-weight: bold;">CDOE,</div>
                                                <div style="margin-top: 5px; font-weight: bold;">
                                                    Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.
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
        } else if (type === "verified_mail") {
            // New template for verified applications (based on the image you provided)
            htmlTemp = `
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
                                        <td>
                                            <div class="header">
                                                <img src="https://lms.ddegjust.ac.in/main/Banner2.png" alt="University Header" style="width: 100%; height: auto; max-height: 200px; object-fit: contain;">
                                            </div>
                                        </td>
                                    </tr>
                                    
                                    <!-- Content -->
                                    <tr>
                                        <td style="padding: 30px; line-height: 1.6; color: #333;">
                                            <div style="font-weight: bold; margin-bottom: 20px;">
                                                Dear Applicant,
                                            </div>

                                            <div style="margin-bottom: 20px;">
                                                This is for the information that you have applied from iLearn portal to pursue 
                                                <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.programCode} - ${data?.programName}</span>, 
                                                from <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE) at Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</span>
                                            </div>

                                            <div style="color: #2e7d32; font-weight: bold; margin: 20px 0; text-align: justify;">
                                                Your initial phase verifying of documents is complete. Now, from the admission portal you are requested to submit an undertaking for further admission process before 
                                                <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.deadline || '<<DATE>>'}</span>.
                                            </div>

                                            <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                <strong>How to Access Your Application:</strong><br>
                                                Please login to your account using your Registration Number and Password at: 
                                                <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                <br><br>
                                                <strong>Your Registration Number:</strong> ${regNo || '[Your Registration Number]'}
                                                <strong>Your Password:</strong> ${password || '[Your Password ]'}
                                            </div>


                                            <div style="color: #d32f2f; font-weight: bold; margin: 20px 0; text-align: justify;">
                                                If you fail to submit the undertaking before 
                                                <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.deadline || '<<DATE>>'}</span>, 
                                                your application will be considered as rejected.
                                            </div>

                                            <div style="margin-top: 30px;">
                                                <div style="font-weight: bold;">CDOE,</div>
                                                <div style="margin-top: 5px; font-weight: bold;">
                                                    Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.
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
        } else if (type === "indian_student_verification") {
            // Build the documents table
            let documentsTable = '';
            if (data?.documents && data?.documents?.length > 0) {
                // Filter documents that have remarks
                const documentsWithRemarks = data?.documents?.filter(doc => doc?.remark && doc?.remark?.trim() !== '');

                if (documentsWithRemarks.length > 0) {
                    documentsTable = `
                                    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                                        <thead>
                                            <tr style="background-color: #f5f5f5;">
                                                <th style="border: 1px solid #ddd; padding: 12px; text-align: left; font-weight: bold; color: #333;">S.No.</th>
                                                <th style="border: 1px solid #ddd; padding: 12px; text-align: left; font-weight: bold; color: #333;">Document Name</th>
                                                <th style="border: 1px solid #ddd; padding: 12px; text-align: left; font-weight: bold; color: #333;">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                `;

                    documentsWithRemarks?.forEach((doc, index) => {
                        documentsTable += `
                                        <tr>
                                            <td style="border: 1px solid #ddd; padding: 12px; text-align: center;">${index + 1}</td>
                                            <td style="border: 1px solid #ddd; padding: 12px;">${doc?.fileName || 'N/A'}</td>
                                            <td style="border: 1px solid #ddd; padding: 12px; color: #d32f2f;">${doc.remark}</td>
                                        </tr>
                                    `;
                    });

                    documentsTable += `
                                        </tbody>
                                    </table>
                                `;
                }
            }

            htmlTemp = `
                    <!DOCTYPE html>
                    <html lang="en">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>CDOE - Document Verification Notice</title>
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
                                            <td style="padding: 30px; line-height: 1.6; color: #333;">
                                                <div style="font-weight: bold; margin-bottom: 20px;">
                                                    Dear ${data?.applicantName || 'Applicant'},
                                                </div>
                                                <div style="margin-bottom: 20px;">
                                                    This is to inform you that you have applied to pursue 
                                                    <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.programCode} - ${data?.programName}</span>, 
                                                    through the <span style="font-weight: bold;">Online Distance Education Program at Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</span>
                                                </div>

                                                <div style="margin: 20px 0; padding: 15px; background-color: #fff3cd; border-left: 4px solid #ffc107;">
                                                    <strong style="font-size: 16px;">Document Verification Status:</strong>
                                                    <div style="margin-top: 10px;">
                                                        Your application is currently under review. During the verification process, the following discrepancies have been identified in your submitted documents:
                                                    </div>
                                                </div>

                                                <div style="margin: 20px 0; padding: 15px; background-color: #ffebee; border: 2px solid #f44336; border-radius: 4px;">
                                                    <strong style="color: #d32f2f; font-size: 16px;">Discrepancy Details:</strong>
                                                    <div style="color: #d32f2f; margin-top: 10px; font-size: 15px;">
                                                        ${data?.discrepencyReason || 'Please review the documents listed below'}
                                                    </div>
                                                </div>

                                                ${documentsTable ? `
                                                <div style="margin: 20px 0;">
                                                    <strong style="font-size: 16px; color: #333; margin-bottom: 10px; display: block;">Documents Requiring Attention:</strong>
                                                    ${documentsTable}
                                                </div>
                                                ` : ''}

                                                <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                    Please login to your account using your credentials at: 
                                                    <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                    <br><br>
                                                </div>

                                                <div style="margin: 20px 0; padding: 15px; background-color: #ffebee; border-left: 4px solid #f44336;">
                                                    <strong style="color: #d32f2f;">Important Deadline:</strong><br>
                                                    <span style="color: #d32f2f;">
                                                        Please submit the corrected documents 
                                                        <strong style="background-color: #fff3cd; padding: 2px 6px; border: 1px dashed #ffc107;">as soon as possible</strong>.
                                                        Failure to do so may result in the rejection of your application.
                                                    </span>
                                                </div>

                                                <div style="margin: 20px 0; text-align: justify;">
                                                    For any queries or assistance, please contact the CDOE admission office during working hours.
                                                </div>

                                                <div style="margin-top: 30px;">
                                                    <div style="font-weight: bold;">With regards,</div>
                                                    <div style="margin-top: 5px; font-weight: bold;">CDOE,</div>
                                                    <div style="margin-top: 5px; font-weight: bold;">
                                                        Guru Jambheshwar University of Science & Technology,<br>
                                                        Hisar (Haryana) India.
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
        } else if (type === "eligibility_status_not_eligible") {
            htmlTemp = `
                        <!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1.0">
                            <title>CDOE - Application Status</title>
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
                                                <td style="padding: 30px; line-height: 1.6; color: #333;">
                                                    <div style="font-weight: bold; margin-bottom: 20px;">
                                                        Dear ${data?.applicantName || 'Applicant'},
                                                    </div>

                                                    <div style="margin-bottom: 20px;">
                                                        Thank you for your interest in pursuing 
                                                        <span style="color: #0066cc; font-weight: bold; background-color: #fff3cd; border: 1px dashed #ffc107; padding: 2px 4px;">${data?.programCode} - ${data?.programName}</span> 
                                                        at <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE), Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</span>
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 20px; background-color: #ffebee; border: 3px solid #f44336; border-radius: 8px;">
                                                        <div style="font-size: 18px; font-weight: bold; color: #c62828; margin-bottom: 15px;">
                                                            Application Status: NOT ELIGIBLE
                                                        </div>
                                                        <div style="color: #d32f2f; text-align: justify;">
                                                            After careful review of your application and submitted documents, we regret to inform you that you have been found <strong>NOT ELIGIBLE</strong> for the program based on the eligibility criteria.
                                                        </div>
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 15px; background-color: #fff3cd; border-left: 4px solid #ffc107;">
                                                        <strong>Reason for Ineligibility:</strong>
                                                        <div style="margin-top: 10px; color: #d32f2f; font-weight: 500;">
                                                            ${data?.discrepencyReason || 'Your application does not meet the minimum eligibility requirements for the program.'}
                                                        </div>
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                        <strong>Application Details:</strong><br>
                                                        <div style="margin-top: 10px;">
                                                            <strong>Program Applied:</strong> ${data?.programCode} - ${data?.programName}<br>
                                                            <strong>Status:</strong> Not Eligible
                                                        </div>
                                                    </div>

                                                    <div style="margin: 20px 0; text-align: justify;">
                                                        <strong>What You Can Do:</strong>
                                                        <ul style="margin: 10px 0; padding-left: 20px;">
                                                            <li style="margin-bottom: 10px;">Review the eligibility criteria for the program on our website</li>
                                                            <li style="margin-bottom: 10px;">Consider applying for other programs that match your qualifications</li>
                                                            <li style="margin-bottom: 10px;">Contact the admission office if you believe there has been an error in evaluation</li>
                                                            <li style="margin-bottom: 10px;">You may reapply once you meet the eligibility requirements</li>
                                                        </ul>
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 15px; background-color: #f5f5f5; border-left: 4px solid #757575;">
                                                        <strong>Need Assistance?</strong><br>
                                                        If you have any questions or require clarification regarding this decision, please contact the CDOE admission office during working hours.
                                                        <br><br>
                                                        You can also login to your account for more details at:
                                                        <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                    </div>

                                                    <div style="margin: 20px 0; text-align: justify;">
                                                        We appreciate your interest in our institution and wish you success in your educational pursuits.
                                                    </div>

                                                    <div style="margin-top: 30px;">
                                                        <div style="font-weight: bold;">With regards,</div>
                                                        <div style="margin-top: 5px; font-weight: bold;">CDOE,</div>
                                                        <div style="margin-top: 5px; font-weight: bold;">
                                                            Guru Jambheshwar University of Science & Technology,<br>
                                                            Hisar (Haryana) India.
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
        } else if (type === "final_af_students") {
            htmlTemp = `
                        <!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1.0">
                            <title>CDOE - Final Verification Notice</title>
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
                                                <td style="padding: 30px; line-height: 1.6; color: #333;">
                                                    <div style="font-weight: bold; margin-bottom: 20px;">
                                                        Dear ${data?.name || 'Applicant'},
                                                    </div>

                                                   <div style="margin-bottom: 20px; text-align: justify;">
                                                        This is to inform you that your application for admission to 
                                                        <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE), Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India</span> 
                                                        for the <span style="font-weight: bold;">${data?.programName}</span> program has been processed and is in the final verification stage.
                                                    </div>


                                                    <div style="margin: 20px 0; padding: 20px; background-color: #fff3cd; border: 3px solid #ffc107; border-radius: 8px;">
                                                        <div style="font-size: 18px; font-weight: bold; color: #f57c00; margin-bottom: 15px; text-align: center;">
                                                            FINAL VERIFICATION - ACTION REQUIRED
                                                        </div>
                                                        <div style="color: #d84315; text-align: center; font-weight: 500;">
                                                            Please verify the details below and respond within <strong style="font-size: 16px; background-color: #ffebee; padding: 3px 8px; border-radius: 4px;">24 hours</strong>
                                                        </div>
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 20px; background-color: #e8f5e9; border: 2px solid #4caf50; border-radius: 8px;">
                                                        <div style="font-size: 16px; font-weight: bold; color: #2e7d32; margin-bottom: 15px;">
                                                            Your Submitted Details:
                                                        </div>
                                                        <table style="width: 100%; border-collapse: collapse;">
                                                            
                                                        
                                                            <tr style="border-bottom: 1px solid #c8e6c9;">
                                                                <td style="padding: 10px; font-weight: bold;">Full Name:</td>
                                                                <td style="padding: 10px; color: #1565c0;">${data?.name || 'N/A'}</td>
                                                            </tr>
                                                            <tr style="border-bottom: 1px solid #c8e6c9;">
                                                                <td style="padding: 10px; font-weight: bold;">Date of Birth:</td>
                                                                <td style="padding: 10px; color: #1565c0;">${data?.dob || 'N/A'}</td>
                                                            </tr>
                                                            <tr style="border-bottom: 1px solid #c8e6c9;">
                                                                <td style="padding: 10px; font-weight: bold;">Mobile Number:</td>
                                                                <td style="padding: 10px; color: #1565c0;">${data?.mobile || 'N/A'}</td>
                                                            </tr>
                                                            <tr style="border-bottom: 1px solid #c8e6c9;">
                                                                <td style="padding: 10px; font-weight: bold;">Nationality ID:</td>
                                                                <td style="padding: 10px; color: #1565c0;">${data?.nationalityId || 'N/A'}</td>
                                                            </tr>
                                                            <tr>
                                                                <td style="padding: 10px; font-weight: bold;">Passport Number:</td>
                                                                <td style="padding: 10px; color: #1565c0;">${data?.passportNumber || 'N/A'}</td>
                                                            </tr>
                                                            <tr>
                                                                <td style="padding: 10px; font-weight: bold;">Bank Account Number:</td>
                                                                <td style="padding: 10px; color: #1565c0;">${data?.bankAccountNumber || 'N/A'}</td>
                                                            </tr>
                                                        </table>
                                                    </div>

                                                 
                                                    <div style="margin: 20px 0; padding: 20px; background-color: #ffebee; border-left: 5px solid #f44336;">
                                                        <div style="font-weight: bold; color: #c62828; font-size: 16px; margin-bottom: 10px;">
                                                            ⚠️ IMPORTANT - IMMEDIATE ACTION REQUIRED:
                                                        </div>
                                                        <ul style="margin: 10px 0; padding-left: 20px; color: #d32f2f;">
                                                            <li style="margin-bottom: 10px;">
                                                                <strong>Please verify all the details mentioned above carefully.</strong>
                                                            </li>
                                                            <li style="margin-bottom: 10px;">
                                                                <strong>If any information is incorrect, reply to this email within 24 hours with the correct details.</strong>
                                                            </li>
                                                            <li style="margin-bottom: 10px;">
                                                                <strong>If we do not receive any response within 24 hours, it will be understood that all the details provided above are correct.</strong>
                                                            </li>
                                                            <li>
                                                                <strong>Once confirmed (either by your response or by default after 24 hours), you will be enrolled as a student.</strong>
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div style="margin: 20px 0; padding: 15px; background-color: #e3f2fd; border-left: 4px solid #2196f3;">
                                                        <strong>How to Respond:</strong><br>
                                                        <div style="margin-top: 10px;">
                                                            Simply reply to this email with any corrections needed. If all details are correct, no action is required from your side.
                                                        </div>
                                                    </div>

                                                    <div style="margin: 20px 0; text-align: justify;">
                                                        For any queries or assistance, please contact the CDOE admission office or reply to this email.
                                                    </div>

                                                    <div style="margin-top: 30px;">
                                                        <div style="font-weight: bold;">With regards,</div>
                                                        <div style="margin-top: 5px; font-weight: bold;">CDOE,</div>
                                                        <div style="margin-top: 5px; font-weight: bold;">
                                                            Guru Jambheshwar University of Science & Technology,<br>
                                                            Hisar (Haryana) India.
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
        } else if (type === "foreign_student_admission") {
            htmlTemp = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>CDOE - Foreign Student Admission Notice</title>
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
                                <td style="padding: 30px; line-height: 1.6; color: #333;">
                                    <div style="font-weight: bold; margin-bottom: 20px; font-size: 18px; color: #1565c0;">
                                        Dear International Student,
                                    </div>

                                    <div style="margin-bottom: 20px; text-align: justify;">
                                        Greetings from <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE), Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India!</span>
                                    </div>

                                    <div style="margin: 25px 0; padding: 25px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px; box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);">
                                        <div style="font-size: 24px; font-weight: bold; color: white; margin-bottom: 15px; text-align: center; text-transform: uppercase; letter-spacing: 1px;">
                                            🎓 Admissions Open for Foreign Students
                                        </div>
                                        <div style="color: #fff; text-align: center; font-size: 16px; font-weight: 500;">
                                            WITHOUT SCHOLARSHIP
                                        </div>
                                    </div>

                                   <div style="margin: 25px 0; text-align: center; font-size: 16px;">
                                        <span style="font-weight: bold; color: #2e7d32;">📋 Fee Structure:</span>
                                        <span style="margin: 0 10px;">Registration Fee: <span style="color: #1565c0; font-weight: bold;">$20</span></span>
                                        <span style="margin: 0 5px;">|</span>
                                        <span style="margin: 0 10px;">Annual Fee: <span style="color: #1565c0; font-weight: bold;">$500</span></span>
                                    </div>

                                    <div style="margin: 25px 0; padding: 20px; background-color: #ffebee; border-left: 5px solid #f44336; border-radius: 4px;">
                                        <div style="font-weight: bold; color: #c62828; font-size: 18px; margin-bottom: 10px;">
                                            ⏰ IMPORTANT DEADLINE:
                                        </div>
                                        <div style="font-size: 20px; color: #d32f2f; font-weight: bold; text-align: center; padding: 15px; background-color: #fff3cd; border: 2px dashed #ffc107; border-radius: 8px; margin-top: 10px;">
                                            Last Date: 15th October 2025, 5:00 PM
                                        </div>
                                    </div>

                                 
                                    <div style="margin: 25px 0; padding: 20px; background-color: #fff3cd; border-left: 4px solid #ffc107;">
                                        <strong style="font-size: 16px;">📝 How to Apply:</strong>
                                        <div style="margin-top: 10px; text-align: justify;">
                                            Visit our admission portal and complete your application before the deadline. For detailed information about programs, eligibility criteria, and application process, please visit our website or contact our international admissions office.
                                        </div>
                                        <div style="margin-top: 15px; text-align: center;">
                                            <a href="${loginUrls}" style="display: inline-block; padding: 12px 30px; background-color: #1976d2; color: white; text-decoration: none; font-weight: bold; border-radius: 5px; font-size: 16px;">Apply Now</a>
                                        </div>
                                    </div>

                                    <div style="margin: 20px 0; padding: 15px; background-color: #f5f5f5; border-left: 4px solid #757575; border-radius: 4px;">
                                        <strong>📞 Need Help?</strong><br>
                                        <div style="margin-top: 10px;">
                                            For any queries regarding the admission process, programs, or fee payment, please contact our international admissions office during working hours.
                                        </div>
                                    </div>

                            
                                    <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e0e0e0;">
                                        <div style="font-weight: bold;">Best Regards,</div>
                                        <div style="margin-top: 5px; font-weight: bold;">CDOE,</div>
                                        <div style="margin-top: 5px; font-weight: bold;">
                                            Guru Jambheshwar University of Science & Technology,<br>
                                            Hisar (Haryana) India.
                                        </div>
                                        <div style="margin-top: 15px; color: #757575; font-size: 14px;">
                                            🌐 Website: <a href="https://lms.ddegjust.ac.in" style="color: #1976d2; text-decoration: none;">https://lms.ddegjust.ac.in</a>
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
        } else if (type === "student_credentials") {
            htmlTemp = `
                    <!DOCTYPE html>
                    <html lang="en">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>CDOE - Login Credentials</title>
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
                                            <td style="padding: 30px; line-height: 1.6; color: #333;">
                                                <div style="font-weight: bold; margin-bottom: 20px; font-size: 18px;">
                                                    Dear ${data?.applicantName || 'Student'},
                                                </div>

                                                <div style="margin-bottom: 20px; text-align: justify;">
                                                    Welcome to <span style="font-weight: bold;">Centre for Distance and Online Education (CDOE), Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India!</span>
                                                </div>

                                                <div style="margin: 25px 0; padding: 25px; background: linear-gradient(135deg, #43a047 0%, #66bb6a 100%); border-radius: 10px; box-shadow: 0 4px 15px rgba(67, 160, 71, 0.4);">
                                                 
                                                    <div style="color: #fff; text-align: center; font-size: 15px;">
                                                        You can now access your student portal
                                                    </div>
                                                </div>

                                                <div style="margin: 25px 0; padding: 25px; background-color: #e3f2fd; border: 3px solid #2196f3; border-radius: 10px;">
                                                    <div style="font-size: 18px; font-weight: bold; color: #1565c0; margin-bottom: 20px; text-align: center;">
                                                        🔐 Your Login Credentials
                                                    </div>
                                                    
                                                    <table style="width: 100%; border-collapse: collapse; background-color: white; border-radius: 8px; overflow: hidden;">
                                                        <tr style="background-color: #f5f5f5;">
                                                            <td style="padding: 15px; font-weight: bold; border-bottom: 2px solid #e0e0e0; width: 40%;">
                                                                Username (Registration No):
                                                            </td>
                                                            <td style="padding: 15px; border-bottom: 2px solid #e0e0e0;">
                                                                <span style="color: #1976d2; font-weight: bold; font-size: 18px; background-color: #fff3cd; padding: 5px 15px; border-radius: 5px; display: inline-block;">
                                                                    ${regNo || '[Registration Number]'}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding: 15px; font-weight: bold; width: 40%;">
                                                                Password:
                                                            </td>
                                                            <td style="padding: 15px;">
                                                                <span style="color: #1976d2; font-weight: bold; font-size: 18px; background-color: #fff3cd; padding: 5px 15px; border-radius: 5px; display: inline-block;">
                                                                    ${password || '[Your Password]'}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </div>


                                                <div style="margin: 25px 0; padding: 20px; background-color: #e8f5e9; border-left: 5px solid #4caf50; border-radius: 4px; text-align: center;">
                                                    <div style="font-weight: bold; font-size: 16px; margin-bottom: 15px; color: #2e7d32;">
                                                        🌐 Access Your Student Portal
                                                    </div>
                                                    <div style="margin-bottom: 15px; font-size: 15px; color: #555;">
                                                        Login URL: <a href="${loginUrls}" style="color: #1976d2; text-decoration: none; font-weight: bold;">${loginUrls}</a>
                                                    </div>
                                                    <a href="${loginUrls}" style="display: inline-block; padding: 12px 40px; background-color: #1976d2; color: white; text-decoration: none; font-weight: bold; border-radius: 5px; font-size: 16px; margin-top: 10px;">
                                                        Login Now
                                                    </a>
                                                </div>

                                                ${data?.programName ? `
                                                <div style="margin: 20px 0; padding: 15px; background-color: #f5f5f5; border-left: 4px solid #757575; border-radius: 4px;">
                                                    <strong>📚 Program Enrolled:</strong>
                                                    <div style="margin-top: 10px; color: #1565c0; font-weight: bold;">
                                                        ${data?.programCode ? `${data.programCode} - ` : ''}${data.programName}
                                                    </div>
                                                </div>
                                                ` : ''}

                                                <div style="margin: 20px 0; padding: 15px; background-color: #ffebee; border-left: 4px solid #f44336; border-radius: 4px;">
                                                    <strong style="color: #c62828;">⚠️ Having Trouble Logging In?</strong>
                                                    <div style="margin-top: 10px; color: #555;">
                                                        If you face any issues accessing your account, please contact our support team or visit the help desk during working hours.
                                                    </div>
                                                </div>

                                                <div style="margin: 20px 0; text-align: justify; color: #555;">
                                                    We're excited to have you join our learning community. If you have any questions or need assistance, please don't hesitate to reach out to us.
                                                </div>

                                                <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e0e0e0;">
                                                    <div style="font-weight: bold;">Best Regards,</div>
                                                    <div style="margin-top: 5px; font-weight: bold;">CDOE,</div>
                                                    <div style="margin-top: 5px; font-weight: bold;">
                                                        Guru Jambheshwar University of Science & Technology,<br>
                                                        Hisar (Haryana) India.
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
        } else {
            // Default template or fallback
            htmlTemp = `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>CDOE - Application Notice</title>
                </head>
                <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
                    <div style="padding: 20px;">
                        <p>Dear Applicant,</p>
                        <p>${message}</p>
                        <p>CDOE,<br>
                        Guru Jambheshwar University of Science & Technology, Hisar (Haryana) India.</p>
                    </div>
                </body>
                </html>
            `;
        }

        console.log("Email HTML Template:", to, subject, message);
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