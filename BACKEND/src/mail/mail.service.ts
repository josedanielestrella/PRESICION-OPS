import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as sgMail from '@sendgrid/mail';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('SENDGRID_API_KEY');

    if (!apiKey) {
      this.logger.error('SENDGRID_API_KEY is not configured');
      return;
    }

    sgMail.setApiKey(apiKey);
    this.logger.log('Mail provider configured: SendGrid');
  }

  async sendVerificationEmail(email: string, token: string, name: string) {
    const frontendUrl = this.configService.get<string>('FRONTEND_URL');
    const link = `${frontendUrl}/auth/confirm-account?token=${token}`;

    await this.send({
      to: email,
      subject: 'Verify your Precision Ops account',
      html: `
        <div style="font-family: 'Poppins', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #002F49; font-size: 28px;">Precision Ops</h1>
          </div>
          <h2 style="color: #002F49;">Welcome, ${name}!</h2>
          <p style="color: #555; font-size: 16px; line-height: 1.6;">
            Thank you for signing up. Please verify your email address to get started.
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${link}" style="background-color: #002F49; color: #FECA39; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">
              Verify Email
            </a>
          </div>
          <p style="color: #999; font-size: 13px;">If you didn't create this account, you can safely ignore this email.</p>
        </div>
      `,
    });
  }

  async sendPasswordResetEmail(email: string, token: string, name: string) {
    const frontendUrl = this.configService.get<string>('FRONTEND_URL') || '';
    const logoUrl = `${frontendUrl}/book.png`;
    const appName = 'Precision Ops';

    await this.send({
      to: email,
      subject: 'Your Precision Ops verification code',
      html: `
        <div style="margin:0; padding:24px; background-color:#f4f8fb; font-family:'Poppins', Arial, sans-serif;">
          <div style="max-width:640px; margin:0 auto; background:#ffffff; border:1px solid #e5edf3; border-radius:28px; overflow:hidden; box-shadow:0 24px 80px -36px rgba(0,47,73,0.28);">
            <div style="padding:32px 32px 20px; background:linear-gradient(135deg, #002F49 0%, #0b4e72 58%, #6fb3d2 100%); text-align:center;">
              <div style="display:inline-flex; align-items:center; justify-content:center; width:76px; height:76px; border-radius:24px; background:rgba(255,255,255,0.92); box-shadow:0 18px 45px -24px rgba(0,0,0,0.35);">
                <img src="${logoUrl}" alt="${appName}" style="width:48px; height:48px; object-fit:contain;" />
              </div>
              <div style="margin-top:16px; color:#ffffff; font-size:24px; font-weight:700; letter-spacing:0.18em;">
                ${appName}
              </div>
            </div>

            <div style="padding:32px;">
              <div style="text-align:center;">
                <div style="display:inline-block; padding:6px 12px; border-radius:999px; background:#e8f3f8; color:#0b4e72; font-size:11px; font-weight:700; letter-spacing:0.22em; text-transform:uppercase;">
                  Password Recovery
                </div>
              </div>

              <h1 style="margin:18px 0 10px; text-align:center; color:#002F49; font-size:32px; line-height:1.2;">
                Your reset code
              </h1>
              <p style="margin:0 auto; max-width:460px; text-align:center; color:#5f6f7d; font-size:16px; line-height:1.7;">
                Hi ${name}, we received a request to reset your password. Enter the verification code below in the password recovery screen to continue.
              </p>

              <div style="margin:28px 0; padding:24px; border-radius:24px; background:linear-gradient(180deg, #f9fcfe 0%, #eef5f9 100%); border:1px solid #dce8f0; text-align:center;">
                <div style="font-size:12px; font-weight:700; letter-spacing:0.22em; text-transform:uppercase; color:#6b7f8f; margin-bottom:10px;">
                  Verification Token
                </div>
                <div style="font-size:40px; line-height:1; font-weight:800; letter-spacing:0.24em; color:#002F49;">
                  ${token}
                </div>
              </div>

              <div style="border-radius:20px; background:#f8fbfd; border:1px solid #e3edf3; padding:18px 20px; color:#5f6f7d; font-size:14px; line-height:1.7;">
                <strong style="color:#002F49;">Security note:</strong> This token expires in 15 minutes and can only be used once. If you did not request a password reset, you can ignore this email safely.
              </div>

              <div style="margin-top:24px; text-align:center; color:#8ca0ae; font-size:13px; line-height:1.7;">
                For your security, never share this code with anyone.
              </div>
            </div>
          </div>
        </div>
      `,
    });
  }

  async sendWelcomeEmail(email: string, name: string) {
    const frontendUrl = this.configService.get<string>('FRONTEND_URL');

    await this.send({
      to: email,
      subject: 'Welcome to Precision Ops!',
      html: `
        <div style="font-family: 'Poppins', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #002F49; font-size: 28px;">Precision Ops</h1>
          </div>
          <h2 style="color: #002F49;">Welcome aboard, ${name}!</h2>
          <p style="color: #555; font-size: 16px; line-height: 1.6;">
            Your account is all set up. You can now manage your business and personal life in one place.
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${frontendUrl}/dashboard" style="background-color: #002F49; color: #FECA39; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">
              Go to Dashboard
            </a>
          </div>
        </div>
      `,
    });
  }

  private async send(msg: { to: string; subject: string; html: string }) {
    const apiKey = this.configService.get<string>('SENDGRID_API_KEY');
    const from = this.configService.get<string>('SENDGRID_FROM_EMAIL');

    if (!apiKey) {
      this.logger.error('Error enviando email: SENDGRID_API_KEY no configurada');
      throw new InternalServerErrorException('Email provider is not configured');
    }

    if (!from) {
      this.logger.error('Error enviando email: SENDGRID_FROM_EMAIL no configurado');
      throw new InternalServerErrorException('Sender email is not configured');
    }

    this.logger.log(
      `Intentando enviar email via SendGrid | to=${msg.to} | from=${from} | subject="${msg.subject}"`,
    );

    try {
      const [response] = await sgMail.send({ ...msg, from });
      this.logger.log(
        `Email enviado correctamente | to=${msg.to} | statusCode=${response?.statusCode ?? 'unknown'}`,
      );
      return response;
    } catch (error: any) {
      const providerErrors = error?.response?.body?.errors;
      const providerDetail =
        Array.isArray(providerErrors) && providerErrors.length > 0
          ? providerErrors
              .map((item: any) => item?.message || JSON.stringify(item))
              .join(' | ')
          : error?.message || 'Unknown provider error';

      this.logger.error(
        `Error enviando email: ${providerDetail}`,
        error?.stack,
      );

      throw new InternalServerErrorException(
        `Failed to send email: ${providerDetail}`,
      );
    }
  }
}
