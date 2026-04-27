import { Body, Controller, Module, Post } from "@nestjs/common";

@Controller("assistant")
class AssistantController {
  @Post("help")
  help(@Body() payload: { intent: "BUY" | "SELL" | "NAVIGATE"; context?: string }) {
    if (payload.intent === "BUY") {
      return { message: "Choisissez un produit/service/ebook, ajoutez au panier puis payez en FCFA via MoMo, Moov ou Celtiis." };
    }
    if (payload.intent === "SELL") {
      return { message: "Créez votre compte vendeur, soumettez vos fiches puis attendez validation admin avant publication." };
    }
    return { message: "Utilisez la recherche en haut de page et les menus Boutique, Services, Ebooks pour naviguer rapidement." };
  }
}

@Module({
  controllers: [AssistantController]
})
export class AiAssistantModule {}
