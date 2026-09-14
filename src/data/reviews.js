export const testimonials = [];

const firstNames = [
  // Arabic
  "Mohammed", "Ali", "Omar", "Fatima", "Aisha", "Hassan", "Khalid", "Zainab", "Tariq", "Salma",
  // Indian
  "Rahul", "Priya", "Vikram", "Sneha", "Karan", "Neha", "Rohan", "Pooja", "Amit", "Anjali",
  // English
  "David", "Sarah", "Michael", "Emma", "James", "Olivia", "William", "Sophia", "John", "Emily"
];

const lastNames = [
  // Arabic
  "Al-Farsi", "Qureshi", "Haddad", "Al-Saud", "Mahmoud", "Khan", "Malik", "Sheikh",
  // Indian
  "Sharma", "Gupta", "Singh", "Patel", "Kumar", "Shah", "Reddy", "Iyer",
  // English
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Wilson"
];

// Mixed length 5-Star Reviews
const reviewTemplates5Star = [
  // Arabic (Short & Long)
  "خدمة ممتازة وسريعة جداً. أنصح الجميع بالتعامل معهم.",
  "أفضل منصة لتحويل العملات الرقمية. تم التحويل في ٥ دقائق فقط.",
  "صراحة كنت متخوف في البداية من تحويل مبالغ كبيرة، لكن فريق الدعم كان معي خطوة بخطوة حتى تم إيداع المبلغ بالكامل في محفظتي بأمان وتشفير عالي. تجربة خرافية ولن تكون الأخيرة، شكرا لسرعة استجابتكم.",
  "تعامل راقي ومصداقية عالية. شكراً لكم.",
  "تجربتي مع هذه المنصة كانت أكثر من رائعة. لقد وفروا لي سيولة ضخمة في وقت قياسي وبأفضل الأسعار المتاحة في السوق، والعمولة كانت واضحة جداً من البداية بدون أي رسوم مخفية.",
  
  // Indian (Short & Long)
  "Bhai bhot fast service hai, maza aa gaya transaction krke.",
  "Pehli baar jab meine try kiya to mujhe thoda darr lag raha tha kyunki amount bada tha. Lekin inki team ne WhatsApp par step-by-step guide kiya aur sirf 5 minute mein mera USDT TRC20 mere Trust Wallet mein aa gaya. Best OTC desk in the market!",
  "Koi scam nahi, 100% legit. Mere USDT safely aa gaye.",
  "Zabardast experience, rate bhi acha dia aur delivery bhi fast. Maine kaafi platforms use kiye hain par aisi speed aur transparency kahin nahi mili. Highly recommended for heavy volume traders.",
  "Bhai ek number service hai, keep it up!",
  
  // English (Short & Long)
  "Excellent service, quick and reliable. Highly recommended.",
  "I have been trading cryptocurrency for over 5 years and I can confidently say this is the most professional OTC desk I have ever encountered. The rates were locked immediately, and the funds appeared in my Binance wallet exactly when they said they would. I will be doing all my future corporate swaps through Flash Crypto.",
  "Customer support is top notch, they reply instantly.",
  "I've done multiple transactions, never faced any issue. It's incredibly difficult to find a trustworthy service that handles multi-chain clearances without heavy slippage. This platform solves all of that with a sleek interface and solid 24/7 support.",
  "Trustworthy desk for large volumes. Will use again.",
  "Outstanding experience, fast settlement as promised."
];

// 4-Star Reviews
const reviewTemplates4Star = [
  // Arabic
  "خدمة جيدة ولكن كان هناك تأخير بسيط في الشبكة.",
  "تمت المعاملة بنجاح، لكن استغرقت ١٠ دقائق بسبب ضغط الشبكة. في النهاية كل شيء كان آمناً وموثوقاً ووصلتني العملات كاملة.",
  
  // Indian
  "Service is good but little transaction delay.",
  "Bhai sab sahi tha lekin aaj Ethereum network thoda slow tha toh 15 minute lag gaye confirm hone mein. Customer support ne time par update de diya tha isliye tension nahi hui.",
  
  // English
  "Transaction successful but network took some time.",
  "Got my USDT but there was a 10 minutes delay due to network congestion on the ERC20 chain. The support team was polite and kept me informed throughout the waiting period."
];

for (let i = 0; i < 110; i++) {
  const is4Star = Math.random() < 0.15; // 15% chance for 4 star
  const stars = is4Star ? 4 : 5;
  const templates = is4Star ? reviewTemplates4Star : reviewTemplates5Star;
  const quote = templates[Math.floor(Math.random() * templates.length)];
  
  const author = firstNames[Math.floor(Math.random() * firstNames.length)] + " " + lastNames[Math.floor(Math.random() * lastNames.length)];

  // Roughly 5% of reviews will have an image attached
  const hasImage = Math.random() < 0.05;
  // which image: 0 for trustwallet, 1 for binance1, 2 for binance2, 3 for binance3
  const imageIndex = hasImage ? Math.floor(Math.random() * 4) : -1;

  testimonials.push({
    quote,
    author,
    stars,
    hasImage,
    imageIndex
  });
}
