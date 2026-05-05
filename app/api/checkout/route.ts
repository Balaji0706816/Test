import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST() {
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],

      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "AI Automation Consultation",
              description:
                "Webaigen consultation for AI automation, workflow planning, and software strategy.",
            },
            unit_amount: 2500,
          },
          quantity: 1,
        },
      ],

      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cancel`,

      billing_address_collection: "required",

      customer_creation: "always",

      phone_number_collection: {
        enabled: true,
      },

      custom_text: {
        submit: {
          message:
            "Your payment is securely processed. A confirmation will be provided after completion.",
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Checkout failed" },
      { status: 500 }
    );
  }
}