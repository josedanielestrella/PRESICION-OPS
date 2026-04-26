import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { createHash, randomInt, randomUUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from '../mail/mail.service';
import {
  SignupDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  UpdatePasswordDto,
  VerifyResetTokenDto,
} from './dto/create-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {}

  async signup(dto: SignupDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 12);
    const verificationToken = randomUUID();

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        lName: dto.lName,
        email: dto.email.toLowerCase(),
        password: hashedPassword,
        verificationToken,
        settings: { create: {} },
      },
    });

    await this.mailService.sendVerificationEmail(
      user.email,
      verificationToken,
      user.name,
    );

    return { message: 'Account created. Please check your email to verify.' };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });

    if (!user || !user.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(dto.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Account is deactivated');
    }

    const token = this.generateToken(user);
    return { access_token: token, user: this.sanitizeUser(user) };
  }

  async verifyEmail(token: string) {
    const user = await this.prisma.user.findFirst({
      where: { verificationToken: token },
    });

    if (!user) {
      throw new BadRequestException('Invalid verification token');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: true, verificationToken: null },
    });

    await this.mailService.sendWelcomeEmail(user.email, user.name);
    return { message: 'Email verified successfully' };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const email = dto.email.toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return { message: 'We sent a verification code to your email if it exists in our system.' };
    }

    const resetToken = String(randomInt(100000, 1000000));
    const resetTokenHash = this.hashToken(resetToken);
    const resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000);

    await this.prisma.user.update({
      where: { id: user.id },
      data: { resetToken: resetTokenHash, resetTokenExpiry },
    });

    await this.mailService.sendPasswordResetEmail(
      user.email,
      resetToken,
      user.name,
    );

    return { message: 'We sent a verification code to your email.' };
  }

  async validateResetPasswordToken(dto: VerifyResetTokenDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
      select: {
        id: true,
        resetToken: true,
        resetTokenExpiry: true,
      },
    });

    if (
      !user ||
      !user.resetToken ||
      !user.resetTokenExpiry ||
      user.resetTokenExpiry <= new Date() ||
      user.resetToken !== this.hashToken(dto.token)
    ) {
      throw new BadRequestException('Invalid or expired verification token');
    }

    return { message: 'Verification token accepted.' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });

    if (
      !user ||
      !user.resetToken ||
      !user.resetTokenExpiry ||
      user.resetTokenExpiry <= new Date() ||
      user.resetToken !== this.hashToken(dto.token)
    ) {
      throw new BadRequestException('Invalid or expired verification token');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 12);

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null,
      },
    });

    return { message: 'Password updated successfully.' };
  }

  async updatePassword(userId: string, dto: UpdatePasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.password) {
      throw new NotFoundException('User not found');
    }

    const isValid = await bcrypt.compare(dto.current_password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 12);
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    return { message: 'Password updated successfully' };
  }

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { settings: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.sanitizeUser(user);
  }

  async handleGoogleAuth(profile: {
    googleId: string;
    email: string;
    name: string;
    lName: string;
    avatar?: string;
  }) {
    let user = await this.prisma.user.findUnique({
      where: { googleId: profile.googleId },
    });

    if (!user) {
      user = await this.prisma.user.findUnique({
        where: { email: profile.email },
      });

      if (user) {
        user = await this.prisma.user.update({
          where: { id: user.id },
          data: {
            googleId: profile.googleId,
            avatar: profile.avatar,
            emailVerified: true,
          },
        });
      } else {
        user = await this.prisma.user.create({
          data: {
            name: profile.name,
            lName: profile.lName,
            email: profile.email,
            googleId: profile.googleId,
            avatar: profile.avatar,
            emailVerified: true,
            settings: { create: {} },
          },
        });
      }
    }

    const token = this.generateToken(user);
    return { access_token: token, user: this.sanitizeUser(user) };
  }

  private generateToken(user: any): string {
    return this.jwtService.sign({
      sub: user.id,
      email: user.email,
      roles: user.roles,
      name: user.name,
    });
  }

  private hashToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  private sanitizeUser(user: any) {
    return {
      id: user.id,
      name: user.name,
      lName: user.lName,
      email: user.email,
      avatar: user.avatar,
      roles: user.roles,
      preferredMode: user.preferredMode,
      emailVerified: user.emailVerified,
      subscriptionStatus: user.subscriptionStatus,
      settings: user.settings || null,
      createdAt: user.createdAt,
    };
  }
}
