import {
  Controller,
  Post,
  Req,
  Res,
  UseGuards,
  Headers,
  RawBodyRequest,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { StripeService } from './stripe.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('stripe')
export class StripeController {
  constructor(private readonly stripeService: StripeService) {}

  @Post('checkout')
  @UseGuards(JwtAuthGuard)
  async createCheckout(
    @CurrentUser('sub') userId: string,
    @CurrentUser('email') email: string,
  ) {
    const url = await this.stripeService.createCheckoutSession(userId, email);
    return { url };
  }

  @Post('billing-portal')
  @UseGuards(JwtAuthGuard)
  async billingPortal(@CurrentUser() user: any) {
    const url = await this.stripeService.createBillingPortalSession(
      user.stripeCustomerId,
    );
    return { url };
  }

  @Post('webhook')
  async webhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') sig: string,
    @Res() res: Response,
  ) {
    try {
      await this.stripeService.handleWebhook(req.rawBody!, sig);
      res.json({ received: true });
    } catch (err) {
      res.status(400).send(`Webhook Error: ${err.message}`);
    }
  }
}
