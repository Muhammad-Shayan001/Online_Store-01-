import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Helper for currency formatting
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

// Premium Email Layout
const getEmailLayout = (content: string, preheader: string = "") => `
  <!DOCTYPE html>
  <html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      /* Base Resets */
      body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f2f2f2; margin: 0; padding: 0; color: #111111; -webkit-font-smoothing: antialiased; }
      a { text-decoration: none; color: inherit; }
      
      /* Container */
      .wrapper { width: 100%; table-layout: fixed; background-color: #f2f2f2; padding-bottom: 40px; }
      .main { background-color: #ffffff; margin: 0 auto; width: 100%; max-width: 600px; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.05); }
      
      /* Header with Luxe Styling */
      .header { background: #000000; padding: 40px 0; text-align: center; background-image: linear-gradient(180deg, #111 0%, #000 100%); }
      .logo { color: #ffffff; font-size: 28px; font-weight: 900; letter-spacing: -1px; text-transform: uppercase; }
      .logo span { color: #6366f1; } /* Brand Color Dot */
      
      /* Content */
      .content { padding: 40px 40px 20px 40px; }
      
      /* Typography */
      h1 { font-size: 24px; font-weight: 800; margin: 0 0 20px 0; color: #000000; letter-spacing: -0.5px; }
      p { font-size: 16px; line-height: 1.6; color: #555555; margin: 0 0 20px 0; }
      strong { color: #000000; font-weight: 700; }
      
      /* Verification Code */
      .verification-badge { background-color: #f3f4f6; border: 2px dashed #e5e7eb; border-radius: 12px; padding: 20px; text-align: center; margin: 30px 0; }
      .code { font-family: monospace; font-size: 32px; font-weight: 700; color: #000000; letter-spacing: 4px; }
      
      /* Order Details Card */
      .order-card { background-color: #fafafa; border-radius: 16px; padding: 24px; margin: 24px 0; border: 1px solid #eeeeee; }
      .item-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #eeeeee; font-size: 15px; }
      .item-row:last-child { border-bottom: none; }
      .total-row { display: flex; justify-content: space-between; margin-top: 16px; padding-top: 16px; border-top: 2px solid #000000; font-weight: 800; font-size: 18px; color: #000000; }
      
      /* Buttons */
      .btn-container { text-align: center; margin: 32px 0; }
      .btn { display: inline-block; background-color: #000000; color: #ffffff; padding: 16px 36px; border-radius: 100px; font-weight: 700; font-size: 14px; letter-spacing: 1px; text-transform: uppercase; transition: transform 0.2s; }
      .btn:hover { background-color: #222222; }
      
      /* Footer */
      .footer { background-color: #f9f9f9; padding: 30px; text-align: center; border-top: 1px solid #eeeeee; }
      .footer p { font-size: 12px; color: #999999; margin: 5px 0; }
      .social-links { margin: 20px 0; }
      .social-link { display: inline-block; margin: 0 8px; color: #999999; font-weight: 600; font-size: 12px; }
      
      @media only screen and (max-width: 620px) {
        .content { padding: 30px 20px; }
        .main { border-radius: 0; width: 100%; }
      }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <!-- Preheader (Hidden) -->
      <div style="display:none;font-size:1px;color:#333333;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">
        ${preheader}
      </div>
      
      <div style="height: 40px;"></div>
      
      <div class="main">
        <div class="header">
          <div class="logo">Luxe<span>.</span></div>
        </div>
        
        <div class="content">
          ${content}
        </div>
        
        <div class="footer">
          <div class="social-links">
            <a href="#" class="social-link">INSTAGRAM</a>
            <a href="#" class="social-link">TWITTER</a>
            <a href="#" class="social-link">WEBSITE</a>
          </div>
          <p>&copy; ${new Date().getFullYear()} LUXE. All rights reserved.</p>
          <p>Designed with precision.</p>
        </div>
      </div>
    </div>
  </body>
  </html>
`;

export async function sendVerificationEmail(email: string, code: string, name: string) {
  if (!process.env.EMAIL_USER) {
    console.warn("EMAIL_USER is not configured in .env.local");
    return;
  }

  const content = `
    <h1>Verify Your Identity</h1>
    <p>Hello ${name},</p>
    <p>Welcome to the inner circle. To secure your account and access exclusive collections, please verify your email address using the code below.</p>
    
    <div class="verification-badge">
      <div class="code">${code}</div>
    </div>
    
    <p style="text-align: center; font-size: 13px; color: #888;">This secure code expires in 15 minutes.</p>
  `;

  try {
    await transporter.sendMail({
      from: `"LUXE Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verify your email access',
      html: getEmailLayout(content, "Use this code to verify your Luxe account."),
    });
    console.log(`Verification email sent to ${email}`);
  } catch (error) {
    console.error("Error sending verification email:", error);
  }
}

export async function sendOrderPlacedEmail(order: any) {
  if (!process.env.EMAIL_USER) return;

  const itemsList = order.items.map((item: any) => `
    <div class="item-row">
      <span style="max-width: 70%;">${item.title} <span style="color: #888;">x${item.quantity}</span></span>
      <span>${formatCurrency(item.price * item.quantity)}</span>
    </div>
  `).join('');

  const content = `
    <h1>Order Confirmed</h1>
    <p>Hi ${order.customer.firstName},</p>
    <p>Your selection has been secured. We are currently preparing your order with the utmost care.</p>
    
    <div class="order-card">
      <p style="font-size: 12px; font-weight: 700; color: #888; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">Order Summary</p>
      <div style="margin-bottom: 16px;">
        <span style="font-size: 20px; font-weight: 800; color: #000;">#${order._id.toString().slice(-6).toUpperCase()}</span>
      </div>
      
      ${itemsList}
      
      <div class="total-row">
        <span>Total</span>
        <span>${formatCurrency(order.total)}</span>
      </div>
    </div>

    <div class="btn-container">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/profile" class="btn">View Order Details</a>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"LUXE Orders" <${process.env.EMAIL_USER}>`,
      to: order.customer.email,
      subject: `Order Confirmation #${order._id.toString().slice(-6).toUpperCase()}`,
      html: getEmailLayout(content, `Thank you for your order #${order._id.toString().slice(-6).toUpperCase()}`),
    });
    console.log(`Order placed email sent to ${order.customer.email}`);
  } catch (error) {
    console.error("Error sending order placed email:", error);
  }
}

export async function sendAdminNewOrderEmail(order: any) {
  if (!process.env.EMAIL_USER) return;
  const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;

  const content = `
    <h1>New Acquisition</h1>
    <p>A new purchase has been completed on the storefront.</p>
    
    <div class="order-card">
      <div class="item-row">
        <strong>Customer</strong>
        <span>${order.customer.firstName} ${order.customer.lastName}</span>
      </div>
      <div class="item-row">
        <strong>Email</strong>
        <span>${order.customer.email}</span>
      </div>
      <div class="item-row">
        <strong>Order ID</strong>
        <span>#${order._id.toString()}</span>
      </div>
      <div class="total-row">
        <span>Value</span>
        <span>${formatCurrency(order.total)}</span>
      </div>
    </div>

    <div class="btn-container">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/admin/orders" class="btn">Access Dashboard</a>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"LUXE System" <${process.env.EMAIL_USER}>`,
      to: adminEmail,
      subject: `[New Order] ${formatCurrency(order.total)} by ${order.customer.firstName}`,
      html: getEmailLayout(content, "New high-value order received."),
    });
    console.log(`Admin alert email sent to ${adminEmail}`);
  } catch (error) {
    console.error("Error sending admin alert email:", error);
  }
}

export async function sendOrderStatusEmail(order: any) {
  if (!process.env.EMAIL_USER) return;

  let subject = `Update on Order #${order._id.toString().slice(-6).toUpperCase()}`;
  let messageTitle = "Status Update";
  let messageBody = '';

  if (order.status === 'Processing') {
    messageTitle = "Processing Begun";
    subject = `Processing: Order #${order._id.toString().slice(-6).toUpperCase()}`;
    messageBody = `
       <p>Your order has been verified and is now entering the processing stage. Our team is inspecting each item.</p>
     `;
  } else if (order.status === 'Delivered') {
    messageTitle = "Package Delivered";
    subject = `Delivered: Order #${order._id.toString().slice(-6).toUpperCase()}`;
    messageBody = `
       <p>Your secure package has been delivered. We trust it meets your expectations.</p>
       <p>Thank you for choosing Luxe.</p>
     `;
  } else {
    messageBody = `<p>Your order status has been updated to: <strong>${order.status}</strong></p>`;
  }

  const content = `
    <h1>${messageTitle}</h1>
    <p>Hi ${order.customer.firstName},</p>
    ${messageBody}
    
    <div class="order-card">
      <div class="item-row">
        <strong>Order Reference</strong>
        <span>#${order._id.toString().slice(-6).toUpperCase()}</span>
      </div>
      <div class="total-row">
        <span>Total</span>
        <span>${formatCurrency(order.total)}</span>
      </div>
    </div>

    <div class="btn-container">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/profile" class="btn">Track Order</a>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"LUXE Updates" <${process.env.EMAIL_USER}>`,
      to: order.customer.email,
      subject: subject,
      html: getEmailLayout(content, messageTitle),
    });
    console.log(`Order status email sent to ${order.customer.email}`);
  } catch (error) {
    console.error("Error sending order status email:", error);
  }
}
