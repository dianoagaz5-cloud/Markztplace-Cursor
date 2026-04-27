import { Module } from "@nestjs/common";
import { AuthModule } from "./auth.module";
import { SellersModule } from "./sellers.module";
import { CatalogModule } from "./catalog.module";
import { OrdersModule } from "./orders.module";
import { PaymentsModule } from "./payments.module";
import { ChatModule } from "./chat.module";
import { AiAssistantModule } from "./assistant.module";
import { PayoutsModule } from "./payouts.module";
import { ShippingModule } from "./shipping.module";
import { EbooksModule } from "./ebooks.module";
import { NotificationsModule } from "./notifications.module";

@Module({
  imports: [
    AuthModule,
    SellersModule,
    CatalogModule,
    OrdersModule,
    PaymentsModule,
    ChatModule,
    NotificationsModule,
    AiAssistantModule,
    PayoutsModule,
    ShippingModule,
    EbooksModule
  ]
})
export class AppModule {}
