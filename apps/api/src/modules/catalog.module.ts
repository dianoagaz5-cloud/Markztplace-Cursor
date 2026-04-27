import { Body, Controller, Get, Module, Param, Patch, Post } from "@nestjs/common";

type Product = {
  id: number;
  sellerId: number;
  type: "PRODUCT" | "SERVICE" | "EBOOK";
  title: string;
  description: string;
  priceFcfa: number;
  approved: boolean;
};

const catalog: Product[] = [];

@Controller("catalog")
class CatalogController {
  @Post()
  create(@Body() payload: Omit<Product, "id" | "approved">) {
    const entry: Product = { id: catalog.length + 1, approved: false, ...payload };
    catalog.push(entry);
    return entry;
  }

  @Get()
  list() {
    return catalog;
  }

  @Patch(":id/approve")
  approve(@Param("id") id: string) {
    const item = catalog.find((entry) => entry.id === Number(id));
    if (!item) {
      return { error: "Item not found" };
    }
    item.approved = true;
    return item;
  }
}

@Module({
  controllers: [CatalogController]
})
export class CatalogModule {}
