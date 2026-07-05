import winston from "winston";
import moment from "moment-timezone";

// မြန်မာအချိန်ကို Format ချပေးမယ့် custom format
const myanmarTime = winston.format((info) => {
  const m = moment().tz("Asia/Yangon");
  // 12 နာရီ format အဖြစ် အတင်းပြောင်းခိုင်းခြင်း
  info.timestamp = m.format("YYYY-MM-DD") + " " + m.format("hh:mm:ss A");
  return info;
});

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    myanmarTime(), // မြန်မာအချိန်ကို အသုံးပြုခြင်း
    winston.format.json(),
  ),
  transports: [
    new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    new winston.transports.File({ filename: "logs/success.log", level: "info" }),
  ],
});

export default logger;
