import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { kits } from "../../../src/content/kits.ts";
import { checkout, couponOf, KitError, receiptState, stripeMode } from "../_shared/kits/core.ts";
import { allowedOrigin, database, env, failure, json, limitedBody, mapping, publicOrigin, stripeClient } from "../_shared/kits/runtime.ts";

serve(async request => {
  let origin: string | undefined;
  try {
    origin = allowedOrigin(request);
    if (request.method === "OPTIONS") return json(null, 200, origin);
    if (request.method !== "POST") throw new KitError(405, "Method not allowed");
    const stripe = stripeClient();
    let input: unknown;
    try { input = JSON.parse(await limitedBody(request, 2048)); } catch (error) { if (error instanceof KitError) throw error; throw new KitError(400, "Invalid request"); }
    if (input && typeof input === "object" && "action" in input && input.action === "receipt") {
      const state = await receiptState(input, stripeMode(env("KITS_STRIPE_SECRET_KEY")), async (sessionId, slug) => {
        const { data, error } = await database().from("kit_purchases").select("status,email_sent_at,owed:delivery_payload->>owed")
          .eq("session_id", sessionId).eq("kit_slug", slug).maybeSingle();
        if (error) throw new KitError(503, "Receipt unavailable");
        return data;
      });
      return json(state, 200, origin);
    }
    return json(await checkout(input, {
      key: env("KITS_STRIPE_SECRET_KEY"), origin: publicOrigin(), catalogue: kits, prices: mapping("KITS_STRIPE_PRICES_JSON"),
      retrievePrice: id => stripe.prices.retrieve(id),
      createSession: (params, options) => stripe.checkout.sessions.create(params, options),
      findPromotion: async code => {
        const found = (await stripe.promotionCodes.list({ code, active: true, limit: 1 })).data[0];
        return found ? { id: found.id, active: found.active, coupon: couponOf(found) } : null;
      },
    }), 200, origin);
  } catch (error) { return failure(error, origin); }
});
