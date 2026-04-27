import { Body, Controller, Get, Module, Post } from "@nestjs/common";

const zones = ["COTONOU", "ABOMEY_CALAVI", "PORTO_NOVO", "NATIONAL"] as const;
type Zone = (typeof zones)[number];

type ShippingRule = {
  zone: Zone;
  standardFeeFcfa: number;
  freeFromFcfa: number;
};

const shippingRules: ShippingRule[] = [
  { zone: "COTONOU", standardFeeFcfa: 1200, freeFromFcfa: 50000 },
  { zone: "ABOMEY_CALAVI", standardFeeFcfa: 1500, freeFromFcfa: 60000 },
  { zone: "PORTO_NOVO", standardFeeFcfa: 2000, freeFromFcfa: 70000 },
  { zone: "NATIONAL", standardFeeFcfa: 3000, freeFromFcfa: 85000 }
];

@Controller("shipping")
class ShippingController {
  @Get("rules")
  getRules() {
    return shippingRules;
  }

  @Post("quote")
  quote(@Body() payload: { zone: Zone; subtotalFcfa: number }) {
    const rule = shippingRules.find((entry) => entry.zone === payload.zone);
    if (!rule) {
      return { error: "Unknown zone" };
    }
    const fee = payload.subtotalFcfa >= rule.freeFromFcfa ? 0 : rule.standardFeeFcfa;
    return { zone: payload.zone, shippingFeeFcfa: fee, subtotalFcfa: payload.subtotalFcfa };
  }
}

@Module({
  controllers: [ShippingController]
})
export class ShippingModule {}
