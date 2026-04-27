import { Body, Controller, Module, Post } from "@nestjs/common";

type ProviderName = "MTN_MOMO" | "MOOV_MONEY" | "CELTIIS_CASH";
type PaymentStatus = "INITIATED" | "CONFIRMED";

type Payment = {
  id: number;
  orderId: number;
  provider: ProviderName;
  amountFcfa: number;
  status: PaymentStatus;
  externalReference: string;
};

const payments: Payment[] = [];

interface PaymentProvider {
  provider: ProviderName;
  initiate(orderId: number, amountFcfa: number): Payment;
}

class MtnProvider implements PaymentProvider {
  provider: ProviderName = "MTN_MOMO";
  initiate(orderId: number, amountFcfa: number): Payment {
    return {
      id: payments.length + 1,
      orderId,
      provider: this.provider,
      amountFcfa,
      status: "INITIATED",
      externalReference: `mtn-${Date.now()}`
    };
  }
}

class MoovProvider implements PaymentProvider {
  provider: ProviderName = "MOOV_MONEY";
  initiate(orderId: number, amountFcfa: number): Payment {
    return {
      id: payments.length + 1,
      orderId,
      provider: this.provider,
      amountFcfa,
      status: "INITIATED",
      externalReference: `moov-${Date.now()}`
    };
  }
}

class CeltiisProvider implements PaymentProvider {
  provider: ProviderName = "CELTIIS_CASH";
  initiate(orderId: number, amountFcfa: number): Payment {
    return {
      id: payments.length + 1,
      orderId,
      provider: this.provider,
      amountFcfa,
      status: "INITIATED",
      externalReference: `celtiis-${Date.now()}`
    };
  }
}

const providers: PaymentProvider[] = [new MtnProvider(), new MoovProvider(), new CeltiisProvider()];

@Controller("payments")
class PaymentsController {
  @Post("initiate")
  initiate(@Body() payload: { orderId: number; amountFcfa: number; provider: ProviderName }) {
    const provider = providers.find((entry) => entry.provider === payload.provider);
    if (!provider) {
      return { error: "Provider unsupported" };
    }
    const payment = provider.initiate(payload.orderId, payload.amountFcfa);
    payments.push(payment);
    return payment;
  }

  @Post("webhook")
  webhook(@Body() payload: { externalReference: string }) {
    const payment = payments.find((entry) => entry.externalReference === payload.externalReference);
    if (!payment) {
      return { acknowledged: false };
    }
    if (payment.status === "CONFIRMED") {
      return { acknowledged: true, idempotent: true, payment };
    }
    payment.status = "CONFIRMED";
    return { acknowledged: true, idempotent: false, payment };
  }
}

@Module({
  controllers: [PaymentsController]
})
export class PaymentsModule {}
