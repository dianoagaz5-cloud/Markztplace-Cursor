import { AppModule } from "../src/modules/app.module";

describe("Marketplace API modules", () => {
  it("should expose root app module", () => {
    expect(AppModule).toBeDefined();
  });
});
