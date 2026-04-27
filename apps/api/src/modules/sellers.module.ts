import { Body, Controller, Get, Module, Param, Patch, Post } from "@nestjs/common";

type SellerProfile = {
  id: number;
  userId: number;
  storeName: string;
  city: string;
  phone: string;
  verified: boolean;
};

const sellers: SellerProfile[] = [];

@Controller("sellers")
class SellersController {
  @Post()
  createSeller(@Body() payload: Omit<SellerProfile, "id" | "verified">) {
    const seller: SellerProfile = { id: sellers.length + 1, verified: false, ...payload };
    sellers.push(seller);
    return seller;
  }

  @Get()
  listSellers() {
    return sellers;
  }

  @Patch(":id/verify")
  verifySeller(@Param("id") id: string) {
    const seller = sellers.find((entry) => entry.id === Number(id));
    if (!seller) {
      return { error: "Seller not found" };
    }
    seller.verified = true;
    return seller;
  }
}

@Module({
  controllers: [SellersController]
})
export class SellersModule {}
