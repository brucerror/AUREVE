import { describe, expect, it } from "vitest";
import { AuthService } from "@/services/auth/auth.service";
import { BuilderStorageService } from "@/services/builder/storage.service";
import { CheckoutService, resolveDeliveryZone } from "@/services/checkout/checkout.service";

describe("AuthService & Malaysian CheckoutService", () => {
  it("supports Google Demo Sign-In with default KL address and session lookup", () => {
    const res = AuthService.signInWithGoogleDemo();
    expect(res.user.email).toBe("aina.nurul@gmail.com");
    expect(res.user.avatarInitials.length).toBe(2);
    expect(res.user.provider).toBe("google_demo");
    expect(res.addresses.length).toBeGreaterThanOrEqual(1);

    const lookup = AuthService.getSessionByToken(res.session.token);
    expect(lookup.user?.id).toBe(res.user.id);

    AuthService.logoutSession(res.session.token);
    expect(AuthService.getSessionByToken(res.session.token).user).toBeNull();
  });

  it("registers and logs in a user with scrypt-hashed password", () => {
    const uniqueEmail = `test-${Date.now()}@example.com`;
    const reg = AuthService.registerWithEmail({
      name: "Daniel Hakim",
      email: uniqueEmail,
      password: "secretPassword123",
    });
    expect(reg.user?.email).toBe(uniqueEmail);
    expect(reg.session).toBeDefined();

    const badLogin = AuthService.loginWithEmail({ email: uniqueEmail, password: "wrongpassword" });
    expect(badLogin.error).toBeDefined();

    const okLogin = AuthService.loginWithEmail({
      email: uniqueEmail,
      password: "secretPassword123",
    });
    expect(okLogin.user?.name).toBe("Daniel Hakim");

    const updated = AuthService.updateProfile(okLogin.user!.id, {
      name: "Daniel Iskandar",
      email: uniqueEmail,
      phone: "+6019-888 1234",
      dateOfBirth: "1997-04-12",
      gender: "male",
      defaultGiftSignOff: "Warmly, Daniel",
      newsletterOptIn: true,
    });
    expect(updated.user?.name).toBe("Daniel Iskandar");
    expect(updated.user?.avatarInitials).toBe("DI");
    expect(updated.user?.phone).toBe("+6019-888 1234");
    expect(updated.user?.dateOfBirth).toBe("1997-04-12");
    expect(updated.user?.defaultGiftSignOff).toBe("Warmly, Daniel");
    expect(updated.user?.newsletterOptIn).toBe(true);

    const addedAddrs = AuthService.addAddress(okLogin.user!.id, {
      label: "Office",
      recipientName: "Daniel Iskandar",
      phone: "+6019-888 1234",
      line1: "Level 12, Menara Integra",
      city: "Kuala Lumpur",
      state: "WP Kuala Lumpur",
      postcode: "50450",
      isDefault: true,
    });
    expect(addedAddrs.length).toBe(1);

    const editedAddrs = AuthService.updateAddress(okLogin.user!.id, addedAddrs[0].id, {
      city: "Petaling Jaya",
      postcode: "47810",
    });
    expect(editedAddrs[0].city).toBe("Petaling Jaya");
    expect(editedAddrs[0].postcode).toBe("47810");
  });

  it("resolves Malaysian delivery zones and fees accurately", () => {
    expect(resolveDeliveryZone("59200", "WP Kuala Lumpur").zone).toBe("klang_valley");
    expect(resolveDeliveryZone("10200", "Pulau Pinang").zone).toBe("peninsular");
    expect(resolveDeliveryZone("88000", "Sabah").zone).toBe("east_malaysia");

    const kvQuote = CheckoutService.calculateQuote(
      [
        {
          id: "c1",
          type: "standard_product",
          createdAt: new Date().toISOString(),
          productId: "him-perf-01",
          slug: "obsidian-ember-eau-de-parfum",
          name: "Obsidian Ember Eau de Parfum",
          imageUrl: "/images/catalog/him-perfume-1.jpg",
          unitPriceSen: 17800,
          quantity: 1,
          lineTotalSen: 17800,
        },
      ],
      "59200",
      "WP Kuala Lumpur"
    );
    expect(kvQuote.deliveryFeeSen).toBe(1200);
    expect(kvQuote.totalSen).toBe(19000);
  });

  it("creates server-verified orders for DuitNow QR, TNG eWallet, and Maybank and clears cart", () => {
    const methods = ["duitnow_qr", "tng_ewallet", "maybank"] as const;
    BuilderStorageService.clearCart();

    for (const method of methods) {
      BuilderStorageService.addCartItem({
        id: `test-item-${method}`,
        type: "standard_product",
        createdAt: new Date().toISOString(),
        productId: "him-perf-01",
        slug: "obsidian-ember-eau-de-parfum",
        name: "Obsidian Ember Eau de Parfum",
        imageUrl: "/images/catalog/him-perfume-1.jpg",
        unitPriceSen: 17800,
        quantity: 2, // 35600 sen -> qualifies for free Klang Valley delivery (>= 30000)
        lineTotalSen: 35600,
      });

      const res = CheckoutService.createOrderAndClearCart({
        paymentMethod: method,
        deliveryDate: "2026-12-15",
        deliverySlot: "afternoon_14_18",
        shippingAddress: {
          recipientName: "Aina Nurul",
          email: "aina.nurul@gmail.com",
          phone: "+6012-345 6789",
          line1: "Unit 18-04, Residensi Kerinchi",
          city: "Kuala Lumpur",
          state: "WP Kuala Lumpur",
          postcode: "59200",
        },
      });

      expect(res.order).toBeDefined();
      expect(res.order!.quote.freeDeliveryApplied).toBe(true);
      expect(res.order!.quote.totalSen).toBe(35600);
      expect(res.order!.paymentMethod).toBe(method);
      expect(BuilderStorageService.listCart().length).toBe(0);
    }
  });
});
