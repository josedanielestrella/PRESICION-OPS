import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StripeService {
  private readonly logger = new Logger(StripeService.name);
  private stripe: any;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    const key = this.configService.get<string>('STRIPE_SECRET_KEY');
    if (key) {
      this.stripe = new Stripe(key);
    }
  }

  async createCustomer(email: string, name: string): Promise<string> {
    const customer = await this.stripe.customers.create({ email, name });
    return customer.id;
  }

  async createCheckoutSession(
    userId: string,
    customerEmail: string,
  ): Promise<string> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    let customerId = user.stripeCustomerId;
    if (!customerId) {
      customerId = await this.createCustomer(
        customerEmail,
        `${user.name} ${user.lName}`,
      );
      await this.prisma.user.update({
        where: { id: userId },
        data: { stripeCustomerId: customerId },
      });
    }

    const session = await this.stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price: this.configService.get<string>('STRIPE_BASIC_PRICE_ID'),
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${this.configService.get('FRONTEND_URL')}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${this.configService.get('FRONTEND_URL')}/pricing`,
      metadata: { userId },
    });

    return session.url;
  }

  async handleWebhook(payload: Buffer, sig: string) {
    const event = this.stripe.webhooks.constructEvent(
      payload,
      sig,
      this.configService.get<string>('STRIPE_WEBHOOK_SECRET'),
    );

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        const userId = session.metadata?.userId;
        if (userId) {
          await this.prisma.user.update({
            where: { id: userId },
            data: {
              subscriptionId: session.subscription as string,
              subscriptionStatus: 'ACTIVE',
            },
          });
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as any;
        const user = await this.prisma.user.findFirst({
          where: { stripeCustomerId: subscription.customer as string },
        });
        if (user) {
          const statusMap: Record<string, string> = {
            active: 'ACTIVE',
            past_due: 'PAST_DUE',
            canceled: 'CANCELED',
            trialing: 'TRIALING',
            incomplete: 'INCOMPLETE',
          };
          await this.prisma.user.update({
            where: { id: user.id },
            data: {
              subscriptionStatus:
                (statusMap[subscription.status] as any) || 'INCOMPLETE',
            },
          });
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as any;
        const user = await this.prisma.user.findFirst({
          where: { stripeCustomerId: subscription.customer as string },
        });
        if (user) {
          await this.prisma.user.update({
            where: { id: user.id },
            data: {
              subscriptionStatus: 'CANCELED',
              subscriptionId: null,
            },
          });
        }
        break;
      }
    }
  }

  async createBillingPortalSession(customerId: string): Promise<string> {
    const session = await this.stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${this.configService.get('FRONTEND_URL')}/settings`,
    });
    return session.url;
  }
}
