import { Body, Controller, Get, Module, Post } from "@nestjs/common";
import * as argon2 from "argon2";

type RegisterInput = { email: string; password: string; role: "CLIENT" | "SELLER" | "ADMIN" };

const users: Array<{ id: number; email: string; passwordHash: string; role: RegisterInput["role"] }> = [];

@Controller("auth")
class AuthController {
  @Post("register")
  async register(@Body() input: RegisterInput) {
    const passwordHash = await argon2.hash(input.password);
    const user = { id: users.length + 1, email: input.email, passwordHash, role: input.role };
    users.push(user);
    return { id: user.id, email: user.email, role: user.role };
  }

  @Get("roles")
  getRoles() {
    return ["CLIENT", "SELLER", "ADMIN"];
  }
}

@Module({
  controllers: [AuthController]
})
export class AuthModule {}
