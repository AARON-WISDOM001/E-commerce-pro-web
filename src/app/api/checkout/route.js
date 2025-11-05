// src/app/api/checkout/route.js
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid";

// Next.js Edge? Keep this as a standard Node route (default).
export async function POST(req) {
  try {
    const body = await req.json();

    // server-side validation (be strict)
    if (
      !body?.customer?.name ||
      !body?.customer?.email ||
      !body?.items?.length
    ) {
      return new Response(
        JSON.stringify({ message: "Missing required fields" }),
        { status: 400 }
      );
    }

    // create order object
    const order = {
      id: uuidv4(),
      customer: body.customer,
      shipping: body.shipping || {},
      items: body.items,
      totals: body.totals,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    // TODO: Implement persistent storage for the order (e.g., database insertion)
    console.log("Order to save:", order);

    // -----------------------------
    // Send confirmation email via Nodemailer
    // -----------------------------
    // Ensure you set SMTP env variables in .env: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM, EMAIL_SUPPORT
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_PORT === "465", // true for 465, false for others
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const html = buildOrderEmailHtml(order);

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || "no-reply@yourdomain.com",
      to: body.customer.email,
      subject: `Order confirmation — ${order.id}`,
      html,
    });

    // respond with order id
    return new Response(JSON.stringify({ ok: true, orderId: order.id }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  } catch (err) {
    console.error("Checkout API error:", err);
    return new Response(
      JSON.stringify({ message: err.message || "Server error" }),
      { status: 500 }
    );
  }
}

// small helper to render email HTML (simple responsive template)
function buildOrderEmailHtml(order) {
  const itemsHtml = order.items
    .map(
      (it) => `
      <tr>
        <td style="padding:8px 0">${escapeHtml(it.name)}</td>
        <td style="padding:8px 0" align="right">${it.quantity} ×</td>
        <td style="padding:8px 0" align="right">$${it.price.toLocaleString()}</td>
      </tr>`
    )
    .join("");

  return `
  <div style="font-family:Arial, sans-serif; color:#111; line-height:1.4; max-width:600px; margin:0 auto; padding:24px;">
    <h2 style="color:#111">Thanks for your order, ${escapeHtml(order.customer.name)}!</h2>
    <p>Order ID: <strong>${order.id}</strong></p>
    <table width="100%" style="border-collapse:collapse; margin-top:16px;">
      ${itemsHtml}
      <tr>
        <td style="padding:8px 0; border-top:1px solid #eee">Grand Total</td>
        <td></td>
        <td align="right" style="font-weight:bold; padding:8px 0; border-top:1px solid #eee;">$${order.totals.grandTotal.toLocaleString()}</td>
      </tr>
    </table>

    <h3 style="margin-top:20px;">Shipping</h3>
    <p>${escapeHtml(order.shipping.address || "")}<br/>${escapeHtml(order.shipping.country || "")}</p>

    <p style="margin-top:20px;">If you need support, reply to this email or contact ${process.env.EMAIL_SUPPORT || "support@example.com"}.</p>

    <p style="margin-top:24px; color:#777; font-size:12px;">This is an automated email. If you didn't place this order, contact support immediately.</p>
  </div>
  `;
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
