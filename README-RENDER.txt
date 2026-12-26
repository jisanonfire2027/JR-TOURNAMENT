ROYAL GAMES BD — Firebase + Render সেটআপ

ক) Firebase (console.firebase.google.com)
1. Authentication > Sign-in method > Email/Password চালু করুন।
2. Realtime Database খুলুন (Firestore নয়)। না থাকলে Create Database।
3. Realtime Database > Rules: database.rules.json ফাইলের সব লেখা পেস্ট করে Publish দিন।
   (Test mode রাখবেন না। এই রুলস ছাড়া যে কেউ ব্যালেন্স বদলাতে পারবে।)
4. firebase-config.js ফাইলে আপনার config বসানো আছে, কিছু বদলাতে হবে না।

খ) Render
1. সব ফাইল GitHub repository-র ROOT-এ আপলোড করুন (ZIP নয়, ভেতরের ফাইলগুলো)।
2. Render Web Service, Runtime: Docker।
3. Manual Deploy > Deploy latest commit।
   ইউজার:  https://YOUR-SERVICE.onrender.com/
   অ্যাডমিন: https://YOUR-SERVICE.onrender.com/admin.html

গ) প্রথম অ্যাডমিন বানানো (একবার)
1. Firebase > Authentication > Users > Add user (আপনার email ও শক্ত password)।
2. admin.html খুলে ওই email দিয়ে Login করুন। নিচে আপনার UID দেখাবে।
3. Realtime Database > Data: admins নামে child, তার ভেতরে নাম = আপনার UID, মান = true (boolean)।
4. admin.html রিফ্রেশ করুন।

যা বদলেছে
- পুরনো PIN (351) বাদ। অ্যাডমিন এখন email ও password দিয়ে ঢোকে।
- ইউজার এখন প্রোফাইল থেকে নাম, ইউজার নেম (ঐচ্ছিক), WhatsApp নম্বর, Gmail ও
  Password — সবই নিজে বদলাতে পারে। Gmail/Password বদলাতে গেলে মাঝেমধ্যে
  Firebase নিরাপত্তার জন্য লগআউট করে আবার লগইন করতে বলতে পারে, এটা স্বাভাবিক।
- Sign Up করার সময় এখন WhatsApp নম্বর দেওয়া বাধ্যতামূলক। পুরনো ইউজারদের
  WhatsApp না থাকলেও সমস্যা নেই, তাদের ডেটা অক্ষত থাকবে।
- ইউজার নিজের প্রোফাইলে ছবি আপলোড করতে পারে (My Profile ট্যাবের ক্যামেরা বাটনে)।
- Deposit-এ bKash, Nagad, Rocket ছাড়াও Upay যোগ হয়েছে। bKash/Nagad Agent ও
  bKash Payment (মার্চেন্ট) নম্বরও আলাদা করে বসানো যায় — নম্বর খালি রাখলে
  সেই অপশন দেখাবে না। Home Page Manager-এ "bKash Merchant API Key" নামে
  একটা ঘর আছে, এটা এখনো কার্যকর না, ভবিষ্যতে আসল bKash Payment Gateway
  চালুর জন্য রাখা হয়েছে।
- Withdraw পেজের নিচে এখন একটা নোটিশ বোর্ড আছে (Home Page Manager থেকে লিখুন)।
- অ্যাডমিন user delete করলে তার ডেটা মুছে যায়, login অ্যাকাউন্ট মুছতে হলে
  Firebase > Authentication থেকে delete করুন।
- ডিভাইস প্রতি অ্যাকাউন্ট লিমিট ব্রাউজারভিত্তিক, ডেটা ক্লিয়ার করলে পাশ কাটানো যায়।
- আগের localStorage ডেটা নতুন ডাটাবেসে আসবে না।
- Browser notification শুধু সাইট খোলা থাকলে আসে।

- এখন Sign Up করার সময় ইউজার নেমও বাধ্যতামূলক (নাম, ইউজার নেম, WhatsApp,
  Gmail, Password — সব লাগবে)। ইউজার নেম ও WhatsApp নম্বর— প্রতিটা একজনের
  জন্য ইউনিক, দুইজন একই ইউজার নেম/নম্বর ব্যবহার করতে পারবে না।
- Login পেজে এখন ৩টা উপায়: Gmail+Password, ইউজার নেম+Password, অথবা
  WhatsApp নম্বর+Password — ইউজার যেকোনো একটা দিয়ে লগইন করতে পারবে।
- "Developer Info" পেজ (ইউজারদের Profile ট্যাব থেকে) এখন সম্পূর্ণ এডিট করা
  যায়: Admin Panel > Developer Profile থেকে লোগো আপলোড, নাম বদলানো এবং
  (আগের একটামাত্র Telegram লিংকের বদলে) ইচ্ছামতো যতগুলো খুশি লিংক
  (YouTube, Facebook, TikTok, Telegram ইত্যাদি) ছবিসহ যোগ করা যায়।

*** জরুরি: এই আপডেটে database.rules.json অনেকটা বদলে গেছে (প্রোফাইল ছবি,
নাম/ইউজার নেম/WhatsApp/Gmail এডিট, এবং ইউজার নেম/WhatsApp দিয়ে লগইনের
জন্য নতুন usernames/phones/uidEmail — এসবের অনুমতির জন্য)। website ফাইল
আপলোড করার সাথে সাথেই Firebase > Realtime Database > Rules-এ গিয়ে নতুন
database.rules.json আবার পেস্ট করে Publish দিতে হবে। নাহলে নতুন কোনো
ফিচার (প্রোফাইল ছবি, নাম বদলানো, ইউজার নেম/WhatsApp দিয়ে লগইন) কাজ করবে
না (Permission denied আসবে)। পুরনো ইউজাররা Gmail+Password দিয়ে আগের মতোই
লগইন করতে পারবে, তাদের কিছু বদলাতে হবে না। ***

ঘ) অটোমেটিক পেমেন্ট (JR-Pay-Bot.apk)
1. database.rules.json আবার Rules-এ পেস্ট করে Publish দিন (নতুন রুলস আছে)।
2. Firebase > Authentication > Users > Add user: বটের জন্য আলাদা email ও password।
   (অ্যাডমিন অ্যাকাউন্ট ব্যবহার করবেন না।)
3. যে ফোনে বিকাশ/নগদের সিম, সেখানে JR-Pay-Bot.apk ইনস্টল করুন
   (Install unknown apps অনুমতি লাগবে)।
4. অ্যাপে বটের email/password দিয়ে Login করুন, তারপর "SMS Permission দিন"।
   Permission আটকে গেলে: Settings > Apps > JR Pay Bot > উপরের ⋮ > Allow restricted settings,
   তারপর আবার চেষ্টা করুন।
5. অ্যাপে যে Bot UID দেখায়: Database > Data-তে paybots > (UID) = true (boolean) যোগ করুন।
6. ফোনের Settings > Apps > JR Pay Bot > Battery > Unrestricted দিন।
7. পুরনো একটা বিকাশ ও নগদ SMS-এর লেখা অ্যাপের টেস্ট ঘরে পেস্ট করে মিলিয়ে দেখুন।
8. ১০ টাকা পাঠিয়ে পুরোটা পরীক্ষা করুন।

মনে রাখুন
- ফোন চালু ও ইন্টারনেটে থাকতে হবে।
- ইউজার যত টাকা পাঠিয়েছে ঠিক তত না লিখলে Pending থাকবে; আপনি দেখে ঠিক করবেন।
- অ্যাপ বন্ধ অবস্থায় আসা SMS পরে পড়ে না; ওগুলো অ্যাডমিন থেকে Approve করুন।
- ফোন বা বটের password অন্যের হাতে গেলে সে ভুয়া পেমেন্ট বানাতে পারবে।
  তখন paybots থেকে UID মুছে দিন।
