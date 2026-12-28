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

নতুন (এই রাউন্ডে যোগ হয়েছে)
- ম্যাচে "Join" চাপলে এখন সরাসরি জয়েন ফর্ম না খুলে আগে একটা বিস্তারিত
  Details পেজ খোলে (Type, Version, Map, Entry Fee, Match Schedule, Prize
  Details, নিয়মাবলী) — নিচে "Join Now!" বাটনে চাপলে তারপর জয়েন ফর্ম আসে।
- জয়েন ফর্মে এখন Free Fire UID এর বদলে প্লেয়ারের গেমের নাম চাওয়া হয়।
  ম্যাচ তৈরির সময় "Entry Type" ঘরে Solo/Duo/Squad লিখলে সেই অনুযায়ী
  জয়েন ফর্মে ১টা/২টা/৪টা করে নাম লেখার ঘর আসবে।
- Result-এ কোনো ম্যাচের উপর ক্লিক করলে এখন একটা আলাদা পেজ খোলে: Win Prize/
  Per Kill/Entry Fee কার্ড, "Winner Winner Winner" টেবিল (Result Entry-তে
  যাদের "Winner (Booyah)" টিক দেওয়া হবে) এবং পূর্ণ Full Result টেবিল।
- Admin Panel-এর User তালিকায় এখন ইউজারের প্রোফাইল ছবি ও WhatsApp নম্বর
  দেখা যায় (ক্লিক করলে WhatsApp-এ সরাসরি মেসেজ পাঠানো যায়)।
- ইউজার প্রোফাইল পেজ নতুন ডিজাইনে — ওপরে গ্রেডিয়েন্ট হেডার (ছবি, নাম,
  ম্যাচ/ব্যালেন্স/জেতা টাকা), নিচে Wallet, Withdraw, Transaction History,
  My Profile, All Rules, Top Players, Developer Profile, Logout।
- লিডারবোর্ড সম্পূর্ণ নতুন করে বানানো হয়েছে — এখন ৩টা ট্যাব:
  ★ এই মাস: যে মাসে যে যত বেশি পেইড ম্যাচে জয়েন করবে তার র‍্যাংক তত ওপরে।
    Admin Panel > Leaderboard থেকে ১ম-১০ম পুরস্কারের অঙ্ক ঠিক করা যায়,
    আর মাস শেষে "এই মাস ফাইনাল করে পুরস্কার দিন" চাপলে টপ ১০ জনের
    ওয়ালেটে সরাসরি টাকা যোগ হয়ে যাবে ও এটা "বিজয়ী ইতিহাস"-এ জমা থাকবে।
  ★ বিজয়ী ইতিহাস: আগের মাসগুলোর ফাইনাল হওয়া বিজয়ীদের তালিকা, মাস বেছে
    বেছে দেখা যায়।
  ★ সর্বকালের: এখন পর্যন্ত সবচেয়ে বেশি পেইড ম্যাচে জয়েন করা খেলোয়াড়দের
    তালিকা (টাকা শুধু তথ্য হিসেবে দেখানো হয়, র‍্যাংকিং-এ ধরা হয় না)।

*** জরুরি: এই আপডেটে database.rules.json আরও বদলেছে (Solo/Duo/Squad
জয়েন, leaderboardHistory, এবং পেইড ম্যাচ গোনার জন্য paidMatches/
monthlyPaid — এসবের অনুমতির জন্য)। website ফাইল আপলোড করার সাথে সাথেই
Firebase > Realtime Database > Rules-এ গিয়ে নতুন database.rules.json
আবার পুরোটা পেস্ট করে Publish দিতে হবে। নাহলে নতুন কোনো ফিচার (ম্যাচ
জয়েন, লিডারবোর্ড) কাজ করবে না (Permission denied আসবে)। পুরনো ইউজাররা
Gmail+Password দিয়ে আগের মতোই লগইন করতে পারবে, তাদের কিছু বদলাতে হবে না। ***

নতুন (সর্বশেষ রাউন্ডে যোগ/পরিবর্তন হয়েছে)
- ওয়েবসাইটের নাম ও লোগো বদলে "ROYAL GAMES BD" করা হয়েছে (লগইন স্ক্রিন,
  হেডার, ব্রাউজার ট্যাব/ফেভিকন, অ্যাডমিন প্যানেলের লগইন ও সাইডবার —
  সবখানে)। Admin Panel > Home Page Manager-এ Logo Upload দিয়ে চাইলে
  পরে এই লোগো বদলেও দেওয়া যাবে।
- ম্যাচ কার্ডের "Join" বাটনে চাপলে এখন সরাসরি জয়েন ফর্ম খোলে (Details
  পেজ না দেখিয়ে)। নিচের সবুজ কাউন্টডাউন/সময়ের অংশে চাপলে ম্যাচ Details
  পেজ খোলে।
- জয়েন ফর্মে এখন প্রতিটা প্লেয়ারের জন্য UID এবং নাম — দুটোই আলাদা ঘরে
  দিতে হয় (আগে শুধু নাম নিতো)। Solo=১ জোড়া, Duo=২ জোড়া, Squad=৪ জোড়া।
- ইউজার প্রোফাইল মেনুতে এখন "Deposit" আলাদা অপশন আছে (Withdraw-এর মতোই),
  চাপলে সরাসরি Deposit পেজ খোলে।
- Admin Panel > Shop পেজে এখন "Shop Logo" আপলোড অপশন আছে — আপলোড করলে
  ইউজার প্যানেলের Shop ট্যাবে ডিফল্ট ডায়মন্ড আইকনের বদলে সেই লোগো দেখাবে।
- My Profile পেজে নাম ও WhatsApp নম্বর — দুটোই আগের মতো পরিবর্তনযোগ্য।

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
