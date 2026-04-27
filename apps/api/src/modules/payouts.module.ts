import { Body, Controller, Get, Module, Patch, Post } from "@nestjs/common";

type CommissionMode = "PERCENTAGE" | "FIXED";

type CommissionConfig = {
  mode: CommissionMode;
  value: number;
};

type Payout = {
  id: number;
  sellerId: number;
  amountFcfa: number;
  status: "PENDING_ADMIN" | "APPROVED" | "REJECTED";
};

const minimumWithdrawalFcfa = 15000;
const commissions: CommissionConfig = { mode: "PERCENTAGE", value: 8 };
const payouts: Payout[] = [];

@Controller("finance")
class PayoutsController {
  @Get("commission")
  getCommission() {
    return commissions;
  }

  @Patch("commission")
  updateCommission(@Body() payload: CommissionConfig) {
    commissions.mode = payload.mode;
    commissions.value = payload.value;
    return commissions;
  }

  @Post("payouts")
  requestPayout(@Body() payload: { sellerId: number; amountFcfa: number }) {
    if (payload.amountFcfa < minimumWithdrawalFcfa) {
      return { error: `Minimum withdrawal is ${minimumWithdrawalFcfa} FCFA` };
    }
    const payout: Payout = { id: payouts.length + 1, sellerId: payload.sellerId, amountFcfa: payload.amountFcfa, status: "PENDING_ADMIN" };
    payouts.push(payout);
    return payout;
  }

  @Patch("payouts/approve")
  approvePayout(@Body() payload: { payoutId: number }) {
    const payout = payouts.find((entry) => entry.id === payload.payoutId);
    if (!payout) {
      return { error: "Payout not found" };
    }
    payout.status = "APPROVED";
    return payout;
  }
}

@Module({
  controllers: [PayoutsController]
})
export class PayoutsModule {}
