const fs = require('fs');

const names = [
  "Tariq Ali", "Rahul Verma", "Oliver Brown", "Aditi Sharma", "Harry Taylor",
  "Mohammad I.", "Sara J.", "Amit K.", "Fatima S.", "Zayn Malik",
  "Priya Singh", "Ayesha Khan", "Rohan P.", "Vikas D.", "James W.",
  "Emma Smith", "Lucas M.", "Liam O.", "Noah B.", "Imran S.",
  "Shahid Q.", "Neha R.", "Karan T.", "Anjali G.", "Nabeel F.",
  "Hassan M.", "Zara L.", "Raj N.", "Isabella T.", "Jack H.",
  "Omar K.", "Alia V.", "Kabir J.", "Ravi B.", "Bilal A.",
  "Pooja M.", "Sneha C.", "William R.", "Charlie S.", "George P."
];

const positiveTexts = [
  "Flash Crypto provided exactly what we needed for high-volume OTC clearances. The process was smooth and incredibly fast.",
  "I was hesitant at first, but the multi-chain clearance system is flawless. My deposits were verified and cleared within minutes. Outstanding service.",
  "The absolute best in the business. No other platform offers this level of liquidity and seamless wallet integration.",
  "Support team was incredibly helpful in getting us set up. The Binance Web3 integration is seamless. Very satisfied with the overall experience.",
  "Reliable, secure, and fast. The exact trifecta you need when dealing with significant crypto volumes. Flash Crypto delivers on all promises.",
  "Bhai Flash Crypto ka software ek number hai! Pura process bahut fast tha, maza aa gaya.",
  "Mera USDT transaction sirf 2 minute me clear ho gaya. Best service provider out there.",
  "Maine kaafi jagah try kiya par ye best hai. Seamless experience from start to finish.",
  "Trust me guys, ye sabse reliable platform hai. Customer support bhi bohot accha hai.",
  "Ekdum bindass service. Koi tension nahi transaction me.",
  "Kya zabardast speed hai! TRC20 transfer itni jaldi hua, I am impressed.",
  "Bhai log, ankhen band karke trust kar sakte ho. Mera bada volume aaram se clear ho gaya.",
  "Zabardast kaam kar raha hai! Binance pe turant transfer ho gaya.",
  "Super fast settlement. I've used many platforms but this one is the most reliable.",
  "Very reliable and fast. 24/7 client managers are incredibly responsive on Live Chat.",
  "Ye service bohot kaam ki hai. Fees thodi hai but speed aur security top notch hai.",
  "Mujhe yakeen nahi tha itna fast hoga. Ekdum genuine aur fast service hai.",
  "Flash USDT software works exactly as described. Outstanding.",
  "Inka response time bohot accha hai. Har step pe help milti hai.",
  "Main pehle thoda hesitant tha, lekin the multi-chain clearance system is flawless. Outstanding service."
];

const neutralTexts = [
  "Thoda transaction delay tha starting me, but support ne help karke clear karwa diya. Overall good.",
  "Late reply from support, but clearance was done fast once they responded. Service is solid.",
  "Platform is great but got a late reply from the chat manager. The transaction was fast though.",
  "Transction delay of about 15 minutes, par safe aur secure laga. Recommended.",
  "Speed could be slightly better on weekends, but still a reliable service.",
  "Thoda sa wait karna pada verification ke liye, but baaki sab seamless tha.",
  "Support team took a while to reply, lekin clearance me koi issue nahi aaya.",
  "Minor transaction delay due to network congestion, overall service is transparent.",
  "Late reply mila support se ek baar, par kaam jaldi ho gaya. 4 stars.",
  "Good platform, thoda transaction delay hua tha mere last order me, but safe hai."
];

const images = [
  'binanceImg',
  'binance2Img',
  'binance3Img',
  'trustWalletImg'
];

let reviews = [];
let id = 1;

// 120 total reviews
for (let i = 0; i < 120; i++) {
  const isNeutral = Math.random() < 0.15; // 15% chance of being a 4 or 4.5 star review
  const stars = isNeutral ? (Math.random() < 0.5 ? 4 : 4.5) : 5;
  const text = isNeutral 
    ? neutralTexts[Math.floor(Math.random() * neutralTexts.length)]
    : positiveTexts[Math.floor(Math.random() * positiveTexts.length)];
  
  const image = images[Math.floor(Math.random() * images.length)];
  const name = names[Math.floor(Math.random() * names.length)];
  const likes = Math.floor(Math.random() * 500) + 10;

  reviews.push(`  { id: ${id}, image: ${image}, username: "${name}", text: "${text}", likes: ${likes}, stars: ${stars} }`);
  id++;
}

const fileContent = `
import binanceImg from '../assets/Images/binance.jpeg';
import binance2Img from '../assets/Images/binance2.jpeg';
import binance3Img from '../assets/Images/binance3.jpeg';
import trustWalletImg from '../assets/Images/trustwallet.jpeg';

export const reviewsData = [
${reviews.join(',\n')}
];
`;

fs.writeFileSync('src/data/reviewsData.js', fileContent);
console.log('Successfully generated src/data/reviewsData.js');
