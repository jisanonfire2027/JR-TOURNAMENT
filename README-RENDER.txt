JR TOURNAMENT — Firebase + Render সেটআপ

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
- ইউজার নিজের email বদলাতে পারে না, শুধু password।
- অ্যাডমিন user delete করলে তার ডেটা মুছে যায়, login অ্যাকাউন্ট মুছতে হলে
  Firebase > Authentication থেকে delete করুন।
- ডিভাইস প্রতি অ্যাকাউন্ট লিমিট ব্রাউজারভিত্তিক, ডেটা ক্লিয়ার করলে পাশ কাটানো যায়।
- আগের localStorage ডেটা নতুন ডাটাবেসে আসবে না।
- Browser notification শুধু সাইট খোলা থাকলে আসে।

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
