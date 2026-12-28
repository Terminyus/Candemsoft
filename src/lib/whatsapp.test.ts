import assert from "node:assert/strict";
import { test } from "node:test";
import { getProducts, getSite } from "./content";
import { whatsappUrl } from "./whatsapp";

test("whatsappUrl: kurumsal hat ve ürüne özel mesaj", () => {
  assert.equal(
    whatsappUrl("Kişisel QR"),
    "https://wa.me/908503031255?text=Merhaba%2C%20Ki%C5%9Fisel%20QR%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",
  );
  assert.equal(getSite().contact.whatsapp, whatsappUrl("Candemsoft"));
  for (const p of getProducts()) {
    assert.ok(decodeURIComponent(whatsappUrl(p.name)).includes(`Merhaba, ${p.name} hakkında`));
  }
});
