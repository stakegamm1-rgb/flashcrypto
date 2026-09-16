export const testimonials = [];

const firstNames = [
  "Mohammed", "Ali", "Omar", "Fatima", "Aisha", 
  "Rahul", "Priya", "Vikram", "Sneha", "Karan",
  "David", "Sarah", "Michael", "Emma", "James"
];

const lastNames = [
  "Al-Farsi", "Qureshi", "Haddad", "Al-Saud", "Mahmoud",
  "Sharma", "Gupta", "Singh", "Patel", "Kumar",
  "Smith", "Johnson", "Williams", "Brown", "Jones"
];

// Exactly 5 long Arabic reviews (minimum 3 lines/sentences)
const arabicLongReviews = [
  "صراحة كنت متخوف في البداية من تحويل مبالغ كبيرة، لكن فريق الدعم كان معي خطوة بخطوة حتى تم إيداع المبلغ بالكامل في محفظتي بأمان وتشفير عالي. تجربة خرافية ولن تكون الأخيرة، شكرا لسرعة استجابتكم ومصداقيتكم التي أثبتت جدارتها في السوق. أنصح الجميع بالتعامل مع هذه المنصة الموثوقة جداً.",
  "تجربتي مع هذه المنصة كانت أكثر من رائعة. لقد وفروا لي سيولة ضخمة في وقت قياسي وبأفضل الأسعار المتاحة في السوق، والعمولة كانت واضحة جداً من البداية بدون أي رسوم مخفية. لقد قمت بالعديد من التحويلات ولم أواجه أي تأخير أو مشكلة فنية على الإطلاق بفضل دعمهم المتواصل.",
  "هذه أفضل خدمة تحويل عملات رقمية تعاملت معها على الإطلاق. السرعة والدقة في إتمام المعاملات لا مثيل لها، خاصة عندما يتعلق الأمر بالمبالغ الضخمة. لقد أصبحوا شريكي الأساسي في جميع معاملاتي التجارية بفضل احترافيتهم وتفانيهم في خدمة العملاء على مدار الساعة.",
  "لقد استخدمت العديد من المنصات سابقاً ولكن هذه المنصة تتفوق عليهم جميعاً من ناحية الأمان والسرعة. الدعم الفني متواجد دائماً للإجابة على استفساراتي ومساعدتي في إتمام المعاملات المعقدة. لا تترددوا أبداً في استخدام خدماتهم لأنهم فعلاً يستحقون خمس نجوم بجدارة.",
  "الشفافية والمصداقية هما ما يميزان هذا الفريق الرائع. تم تحويل المبلغ إلى محفظتي في أقل من خمس دقائق مع توضيح كامل لجميع رسوم الشبكة بشكل صريح وواضح. بفضلهم تمكنت من إنجاز صفقاتي بسرعة وأمان تام، وسأستمر في التعامل معهم بلا شك."
];

// Other long reviews (Indian & English)
const otherLongReviews = [
  "Pehli baar jab meine try kiya to mujhe thoda darr lag raha tha kyunki amount bada tha. Lekin inki team ne WhatsApp par step-by-step guide kiya aur sirf 5 minute mein mera USDT TRC20 mere Trust Wallet mein aa gaya. Best OTC desk in the market, I will definitely recommend this to all my trading friends and partners.",
  "Zabardast experience, rate bhi acha dia aur delivery bhi fast. Maine kaafi platforms use kiye hain par aisi speed aur transparency kahin nahi mili. Highly recommended for heavy volume traders. Inka customer support 24/7 available rehta hai jo ki ek bohot badi baat hai hum jaise traders ke liye.",
  "I have been trading cryptocurrency for over 5 years and I can confidently say this is the most professional OTC desk I have ever encountered. The rates were locked immediately, and the funds appeared in my Binance wallet exactly when they said they would. I will be doing all my future corporate swaps through Flash Crypto.",
  "I've done multiple transactions, never faced any issue. It's incredibly difficult to find a trustworthy service that handles multi-chain clearances without heavy slippage. This platform solves all of that with a sleek interface and solid 24/7 support. Highly recommended for anyone doing large transfers.",
  "Bhai sab sahi tha lekin aaj Ethereum network thoda slow tha toh 15 minute lag gaye confirm hone mein. Customer support ne time par update de diya tha isliye tension nahi hui. Baad mein sab smoothly clear ho gaya aur funds safe the. Great service overall!",
  "Got my USDT but there was a 10 minutes delay due to network congestion on the ERC20 chain. The support team was polite and kept me informed throughout the waiting period. They provided the transaction hash instantly so I could track it myself. Excellent communication.",
  "Outstanding experience, fast settlement as promised. The platform is extremely user-friendly and the security features give you total peace of mind when transferring significant sums. I'm glad I found a reliable partner for my daily crypto liquidity needs."
];

// Add Arabic reviews
arabicLongReviews.forEach((quote) => {
  testimonials.push({
    quote,
    author: firstNames[Math.floor(Math.random() * 5)] + " " + lastNames[Math.floor(Math.random() * 5)],
    stars: 5,
    hasImage: Math.random() < 0.1,
    imageIndex: Math.floor(Math.random() * 4)
  });
});

// Add Other reviews
for (let i = 0; i < 105; i++) {
  const is4Star = Math.random() < 0.2;
  testimonials.push({
    quote: otherLongReviews[Math.floor(Math.random() * otherLongReviews.length)],
    author: firstNames[Math.floor(Math.random() * 10) + 5] + " " + lastNames[Math.floor(Math.random() * 10) + 5],
    stars: is4Star ? 4 : 5,
    hasImage: Math.random() < 0.1,
    imageIndex: Math.floor(Math.random() * 4)
  });
}
