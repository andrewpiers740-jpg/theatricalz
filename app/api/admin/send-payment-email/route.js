// app/api/admin/send-payment-email/route.js - Send payment details email and mark order sent
import { checkAdminPasscode } from '@/lib/adminAuth';
import { getOrder, markOrderSent, saveOrder } from '@/lib/orderStore';
import { newAccessToken } from '@/lib/orderToken';
import { sendMail } from '@/lib/mailer';
import { paymentDetailsEmail } from '@/utils/emailTemplates';
import { parsePaymentDetail, money, paymentMethodParts, methodLabelFor, isPaymentLink } from '@/lib/order';
import { amountDueNow } from '@/lib/payInFour';
import { createCardLink } from '@/lib/stripe';
import { SITE } from '@/config/site';

export async function POST(request) {
  const authError = await checkAdminPasscode(request);
  if (authError) return authError;

  try {
    const { orderId, methodId, paymentDetailText, customOpening, customClosing, instalment } = await request.json();

    if (!orderId) {
      return Response.json({ error: 'Order ID is required' }, { status: 400 });
    }

    const order = await getOrder(orderId);
    if (!order) {
      return Response.json({ error: 'Order not found' }, { status: 404 });
    }

    // An order made before tokens existed gets its private token now, so the link in this email is a protected one.
    if (!order.accessToken) {
      order.accessToken = newAccessToken();
      await saveOrder(order);
    }

    const customerEmail = order.customer?.email;
    if (!customerEmail) {
      return Response.json({ error: 'Order has no customer email address' }, { status: 400 });
    }

    // Which Pay in 4 payment is being asked for (1 to 4). Orders paid in full have only one.
    const part = order.payInFour ? Math.min(4, Math.max(1, Math.trunc(Number(instalment)) || order.payInFour.current || 1)) : 1;
    if (order.payInFour) order.payInFour = { ...order.payInFour, current: part };

    let parsedFields = parsePaymentDetail(paymentDetailText || '');
    if ((methodId || order.paymentMethod) === 'card' && !parsedFields.some((f) => isPaymentLink(f.value))) {
      // No link pasted: use the one already made for this payment, or ask Stripe for one.
      const key = order.payInFour ? String(part) : 'full';
      let url = order.cardLinks?.[key];
      if (!url && order.freight === null) {
        return Response.json({ error: 'Freight for this order is not in the total yet. Confirm it with the customer, then paste your own Stripe link for the full amount.' }, { status: 400 });
      }
      if (!url) {
        const made = await createCardLink(order, part);
        if (!made.url) {
          return Response.json({ error: `${made.error} You can paste a card payment link (it starts with https://) instead.` }, { status: 400 });
        }
        url = made.url;
        order.cardLinks = { ...order.cardLinks, [key]: url };
      }
      parsedFields = parsePaymentDetail(url);
    }
    await saveOrder(order);
    const amountStr = money(amountDueNow(order));
    const defaultParts = paymentMethodParts(methodId || order.paymentMethod, amountStr, order.ref || order.id, !!order.payInFour, part);

    const opening = customOpening || defaultParts.opening;
    const closing = customClosing || defaultParts.closing;
    const methodLabel = methodLabelFor(methodId || order.paymentMethod, !!order.payInFour) || 'Direct Payment';

    const appUrl = process.env.APP_URL || `https://${SITE.domain}`;

    const emailData = paymentDetailsEmail({
      order,
      customer: order.customer,
      methodLabel,
      opening,
      fields: parsedFields,
      closing,
      appUrl,
    });

    const sendResult = await sendMail({
      to: customerEmail,
      subject: emailData.subject,
      html: emailData.html,
      text: emailData.text,
      replyTo: SITE.reply?.channels?.email || 'sales@theatricalz.com.au',
    });

    await markOrderSent(orderId, parsedFields);

    return Response.json({
      success: true,
      emailSent: sendResult.sent,
      reason: sendResult.reason || null,
      parsedFields,
    });
  } catch (err) {
    console.error('[send-payment-email] Error:', err);
    return Response.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}
