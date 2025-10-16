// Email notification helper for sellers
export async function sendOrderNotificationToSellers(orderDetails: {
  orderId: string
  customerName: string
  customerEmail: string
  items: Array<{ name: string; quantity: number; price: number }>
  total: number
  shippingAddress: any
  paymentMethod: string
  customerNotes?: string
}) {
  // In a production environment, you would use a service like Resend, SendGrid, or AWS SES
  // For now, we'll log the email content
  console.log("[v0] Email notification to sellers:", {
    subject: `New Order #${orderDetails.orderId.slice(0, 8)}`,
    to: "sellers",
    content: {
      orderId: orderDetails.orderId,
      customer: {
        name: orderDetails.customerName,
        email: orderDetails.customerEmail,
      },
      items: orderDetails.items,
      total: orderDetails.total,
      shippingAddress: orderDetails.shippingAddress,
      paymentMethod: orderDetails.paymentMethod,
      notes: orderDetails.customerNotes,
    },
  })

  // TODO: Implement actual email sending
  // Example with Resend:
  // await resend.emails.send({
  //   from: 'Moppers <orders@moppers.com>',
  //   to: sellerEmails,
  //   subject: `New Order #${orderDetails.orderId.slice(0, 8)}`,
  //   html: generateOrderEmailHTML(orderDetails)
  // })
}

export function generateOrderEmailHTML(orderDetails: {
  orderId: string
  customerName: string
  customerEmail: string
  items: Array<{ name: string; quantity: number; price: number }>
  total: number
  shippingAddress: any
  paymentMethod: string
  customerNotes?: string
}): string {
  const itemsHTML = orderDetails.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${item.name}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
      <td style="padding: 8px; border-bottom: 1px solid #e5e7eb; text-align: right;">$${item.price.toFixed(2)}</td>
    </tr>
  `,
    )
    .join("")

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>New Order Notification</title>
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">New Order Received</h1>
        
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h2 style="margin-top: 0;">Order #${orderDetails.orderId.slice(0, 8)}</h2>
          <p><strong>Total:</strong> $${orderDetails.total.toFixed(2)}</p>
          <p><strong>Payment Method:</strong> ${orderDetails.paymentMethod}</p>
        </div>

        <h3>Customer Information</h3>
        <p><strong>Name:</strong> ${orderDetails.customerName}</p>
        <p><strong>Email:</strong> <a href="mailto:${orderDetails.customerEmail}">${orderDetails.customerEmail}</a></p>

        <h3>Shipping Address</h3>
        <p>
          ${orderDetails.shippingAddress.street}<br>
          ${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.state} ${orderDetails.shippingAddress.zipCode}<br>
          ${orderDetails.shippingAddress.country}
        </p>

        <h3>Order Items</h3>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <thead>
            <tr style="background-color: #f3f4f6;">
              <th style="padding: 8px; text-align: left; border-bottom: 2px solid #e5e7eb;">Product</th>
              <th style="padding: 8px; text-align: center; border-bottom: 2px solid #e5e7eb;">Quantity</th>
              <th style="padding: 8px; text-align: right; border-bottom: 2px solid #e5e7eb;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHTML}
          </tbody>
        </table>

        ${
          orderDetails.customerNotes
            ? `
        <h3>Customer Notes</h3>
        <p style="background-color: #fef3c7; padding: 10px; border-radius: 4px; border-left: 4px solid #f59e0b;">
          ${orderDetails.customerNotes}
        </p>
        `
            : ""
        }

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 14px;">
          <p>This is an automated notification from Moppers. Please contact the customer to arrange delivery.</p>
        </div>
      </body>
    </html>
  `
}
