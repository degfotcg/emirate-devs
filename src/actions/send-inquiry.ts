import { InquiryFormData, inquirySchema } from '../types/inquiry';
import { saveInquiryToSupabase } from '../lib/supabase';

export interface ActionResponse {
  success: boolean;
  message: string;
  submissionId?: string;
  data?: InquiryFormData;
  error?: string;
  savedToSupabase?: boolean;
  supabaseError?: string;
}

/**
 * Server Action / API Handler for sending client inquiries via Resend API.
 * Follows Next.js Server Action signature and Express route handler requirements.
 */
export async function sendInquiryAction(rawData: InquiryFormData): Promise<ActionResponse> {
  try {
    // 1. Server-side Zod validation
    const validatedData = inquirySchema.parse(rawData);

    // 2. Prepare email content
    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.RECIPIENT_EMAIL || 'alex.rivera.dev@example.com';

    const emailSubject = `[New Project Inquiry] ${validatedData.projectType} - ${validatedData.name}`;
    const emailHtmlBody = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; background: #f8fafc; padding: 24px; }
            .card { background: #ffffff; border-radius: 12px; padding: 32px; border: 1px solid #e2e8f0; max-width: 600px; margin: 0 auto; boxShadow: 0 4px 12px rgba(0,0,0,0.05); }
            .header { border-bottom: 2px solid #3b82f6; padding-bottom: 16px; margin-bottom: 24px; }
            .title { font-size: 20px; font-weight: 700; color: #0f172a; margin: 0; }
            .badge { display: inline-block; background: #eff6ff; color: #2563eb; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; }
            .field-group { margin-bottom: 16px; }
            .label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; font-weight: 600; margin-bottom: 4px; }
            .value { font-size: 15px; color: #0f172a; font-weight: 500; }
            .message-box { background: #f1f5f9; padding: 16px; border-radius: 8px; font-size: 14px; line-height: 1.6; border-left: 4px solid #3b82f6; }
            .footer { margin-top: 32px; font-size: 12px; color: #94a3b8; text-align: center; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="header">
              <span class="badge">${validatedData.projectType}</span>
              <h1 class="title" style="margin-top: 8px;">New Inquiry from ${validatedData.name}</h1>
            </div>

            <div class="field-group">
              <div class="label">Client Contact</div>
              <div class="value">${validatedData.name} &lt;${validatedData.email}&gt;</div>
              ${validatedData.phone ? `<div class="value">Phone: ${validatedData.phone}</div>` : ''}
              ${validatedData.company ? `<div class="value">Company: ${validatedData.company} ${validatedData.role ? `(${validatedData.role})` : ''}</div>` : ''}
            </div>

            <div style="display: flex; gap: 24px; margin-bottom: 20px;">
              <div class="field-group" style="flex: 1;">
                <div class="label">Estimated Budget</div>
                <div class="value" style="color: #16a34a; font-weight: 700;">${validatedData.budget}</div>
              </div>
              <div class="field-group" style="flex: 1;">
                <div class="label">Timeline</div>
                <div class="value">${validatedData.timeline}</div>
              </div>
            </div>

            <div class="field-group">
              <div class="label">Project Summary & Details</div>
              <div class="message-box">${validatedData.description.replace(/\n/g, '<br/>')}</div>
            </div>

            ${validatedData.preferredTech && validatedData.preferredTech.length > 0 ? `
              <div class="field-group">
                <div class="label">Requested Tech Stack</div>
                <div class="value">${validatedData.preferredTech.join(', ')}</div>
              </div>
            ` : ''}

            <div class="footer">
              Sent automatically from Yaya Victor | Emirate Devs Portfolio App &bull; Target Recipient: ${recipientEmail}
            </div>
          </div>
        </body>
      </html>
    `;

    // 3. Dispatch via Resend API if API key exists
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: 'Yaya Victor Portfolio <onboarding@resend.dev>',
          to: [recipientEmail],
          reply_to: validatedData.email,
          subject: emailSubject,
          html: emailHtmlBody,
        }),
      });

      if (!resendRes.ok) {
        const errorText = await resendRes.text();
        console.warn('Resend Email Dispatch Warning:', errorText);
      }
    } else {
      console.log('📧 [Inquiry Received - Simulated Mode (No RESEND_API_KEY configured)]', {
        to: recipientEmail,
        subject: emailSubject,
        client: validatedData.email,
        budget: validatedData.budget,
      });
    }

    const submissionId = `INQ-${Date.now().toString(36).toUpperCase()}`;

    // 4. Save record to Supabase
    const supabaseResult = await saveInquiryToSupabase(validatedData, submissionId);
    
    let dbStatusMsg = '';
    if (supabaseResult.savedToSupabase) {
      dbStatusMsg = ' Saved directly to Supabase cloud database.';
    } else {
      dbStatusMsg = ` Saved locally. (Supabase notice: ${supabaseResult.error || 'Permission missing'}. Run SQL migration script in Supabase SQL Editor to enable direct cloud table insert).`;
    }

    return {
      success: true,
      message: `Inquiry successfully submitted! Reference: ${submissionId}.${dbStatusMsg}`,
      submissionId,
      data: validatedData,
      savedToSupabase: supabaseResult.savedToSupabase,
      supabaseError: supabaseResult.error,
    };
  } catch (err: unknown) {
    console.error('Error in sendInquiryAction:', err);
    if (err && typeof err === 'object' && 'errors' in err) {
      return {
        success: false,
        message: 'Validation failed. Please check the form fields and try again.',
        error: 'Invalid form input structure',
      };
    }
    return {
      success: false,
      message: 'Failed to dispatch inquiry. Please try again or email directly.',
      error: err instanceof Error ? err.message : 'Unknown server error',
    };
  }
}
