import nodemailer from "nodemailer";
import dotenv from "dotenv";

const createTransporter = () => {
  console.log(process.env.MAIL_USER, process.env.MAIL_PASS);
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
};

export default createTransporter;
