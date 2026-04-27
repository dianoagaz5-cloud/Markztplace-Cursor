import { Body, Controller, Get, Module, Param, Post } from "@nestjs/common";
import { randomUUID } from "crypto";

type Ebook = {
  id: number;
  sellerId: number;
  title: string;
  coverUrl: string;
  fileKey: string;
  priceFcfa: number;
};

type EbookAccess = {
  token: string;
  ebookId: number;
  userId: number;
  expiresAt: number;
  used: boolean;
};

const ebooks: Ebook[] = [];
const accessTokens: EbookAccess[] = [];

@Controller("ebooks")
class EbooksController {
  @Post()
  create(@Body() payload: Omit<Ebook, "id">) {
    const ebook: Ebook = { id: ebooks.length + 1, ...payload };
    ebooks.push(ebook);
    return ebook;
  }

  @Get()
  list() {
    return ebooks;
  }

  @Post(":id/access")
  createAccessToken(@Param("id") id: string, @Body() payload: { userId: number; ttlSeconds?: number }) {
    const ebook = ebooks.find((entry) => entry.id === Number(id));
    if (!ebook) {
      return { error: "Ebook not found" };
    }
    const access: EbookAccess = {
      token: randomUUID(),
      ebookId: ebook.id,
      userId: payload.userId,
      expiresAt: Date.now() + (payload.ttlSeconds ?? 900) * 1000,
      used: false
    };
    accessTokens.push(access);
    return access;
  }

  @Post("download")
  consumeToken(@Body() payload: { token: string }) {
    const token = accessTokens.find((entry) => entry.token === payload.token);
    if (!token || token.used || token.expiresAt < Date.now()) {
      return { allowed: false };
    }
    token.used = true;
    return { allowed: true, ebookId: token.ebookId, signedUrl: `https://storage.example/ebooks/${token.ebookId}?token=${token.token}` };
  }
}

@Module({
  controllers: [EbooksController]
})
export class EbooksModule {}
import { Body, Controller, Get, Module, Param, Post } from "@nestjs/common";
import { randomUUID } from "crypto";

type Ebook = {
  id: number;
  sellerId: number;
  title: string;
  coverUrl: string;
  fileKey: string;
  priceFcfa: number;
};

type EbookAccess = {
  token: string;
  ebookId: number;
  userId: number;
  expiresAt: number;
  used: boolean;
};

const ebooks: Ebook[] = [];
const accessTokens: EbookAccess[] = [];

@Controller("ebooks")
class EbooksController {
  @Post()
  create(@Body() payload: Omit<Ebook, "id">) {
    const ebook: Ebook = { id: ebooks.length + 1, ...payload };
    ebooks.push(ebook);
    return ebook;
  }

  @Get()
  list() {
    return ebooks;
  }

  @Post(":id/access")
  createAccessToken(@Param("id") id: string, @Body() payload: { userId: number; ttlSeconds?: number }) {
    const ebook = ebooks.find((entry) => entry.id === Number(id));
    if (!ebook) {
      return { error: "Ebook not found" };
    }
    const access: EbookAccess = {
      token: randomUUID(),
      ebookId: ebook.id,
      userId: payload.userId,
      expiresAt: Date.now() + (payload.ttlSeconds ?? 900) * 1000,
      used: false
    };
    accessTokens.push(access);
    return access;
  }

  @Post("download")
  consumeToken(@Body() payload: { token: string }) {
    const token = accessTokens.find((entry) => entry.token === payload.token);
    if (!token || token.used || token.expiresAt < Date.now()) {
      return { allowed: false };
    }
    token.used = true;
    return { allowed: true, ebookId: token.ebookId, signedUrl: `https://storage.example/ebooks/${token.ebookId}?token=${token.token}` };
  }
}

@Module({
  controllers: [EbooksController]
})
export class EbooksModule {}
