/*import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import transporter from './config/emailConfig.js';
import getEmailTemplate from './templates/emailTemplates.js';

dotenv.config();
const app = express();

const getRandomTransporter = () => {
  let accounts = [];
  try {
    accounts = JSON.parse(process.env.EMAIL_ACCOUNTS || '[]');
  } catch (err) {
    console.error("Failed to parse EMAIL_ACCOUNTS from .env", err);
  }

  if (accounts.length === 0) {
    throw new Error("No email accounts configured. Please set EMAIL_ACCOUNTS in .env");
  }

  const randomIndex = Math.floor(Math.random() * accounts.length);
  const { user: emailUser, pass: emailPass } = accounts[randomIndex];

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

  return { transporter, emailUser };
};

const allowedOrigins = process.env.CORS_ORIGIN?.split(',') || ['https://vanshhingrajiya.vercel.app', 'https://printease-32zz.onrender.com'];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);


app.use(express.json());

app.post("/send-mail", async (req, res) => {
  const { name, email, message } = req.body;
  try {
    if (process.env.NODE_ENV === "production") {
      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error("EMAIL_USER and EMAIL_PASS must be set in .env");
      }

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER || "tp1741854@gmail.com",
        subject: `New message from ${name}`,
        text: ` 
                  Name : ${name}
                  Email : ${email}
                  Message : ${message}
              `,
      });

    } else {
      console.log("Dummy hit in development");
    }

    console.log("/send-mail: ", email);
    res.status(200).json({ success: true });
  } catch (err) {
    console.log("Error sending mail", err);
    res.status(500).json({ success: false });
  }
});

app.post("/print-ease/send-mail", async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate required parameters
    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Missing required parameters: email and otp are required',
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format',
      });
    }

    // Validate OTP (should be numeric and 4-6 digits)
    if (!/^\d{4,6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: 'OTP must be a 4-6 digit number',
      });
    }

    // Get email template
    const template = getEmailTemplate(otp);

    // Email options
    const { transporter: dynamicTransporter, emailUser } = getRandomTransporter();

    const mailOptions = {
      from: emailUser,
      to: email,
      subject: template.subject,
      html: template.html,
    };

    // Send email
    const info = await dynamicTransporter.sendMail(mailOptions);

    console.log("/print-ease/send-mail: ", email);

    res.status(200).json({
      success: true,
      message: 'OTP sent successfully to your email',
      messageId: info.messageId,
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log("Server running on port 3000 🚀"));*/


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || [
      "http://localhost:5173",
      "https://your-portfolio.vercel.app"
    ],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());

// Single Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Contact form API
app.post("/send-mail", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `,
    });

    console.log("Contact email sent from:", email);

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });

  } catch (error) {
    console.error("Error sending email:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send email",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

