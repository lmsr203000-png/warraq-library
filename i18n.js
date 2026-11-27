// Complete Arabic / English interface. Only the language preference is stored.
(() => {
  const dictionary = {"ماذا تقرئين": "What will you read", "اليوم؟": "today?", "أربع قراءات في الأدب والمعرفة وتأملات النفس.": "Four picks across literature, ideas, and reflection.", "رفّ الكتب": "Bookshelf", "نموذج تعليمي. لا تُحفظ بيانات الدخول.": "Practice form. Sign-in details are never saved.","شاركينا ملاحظاتك عبر GitHub.": "Share your feedback through GitHub.","انتقلي إلى المحتوى": "Skip to content", "ورّاق": "Warraq", "مكتبتك للقراءة": "Your reading library", "الرئيسية": "Home", "تسجيل الدخول": "Sign in", "إنشاء حساب": "Create account", "التنقل الرئيسي": "Main navigation", "مساحة صغيرة لعوالم واسعة": "A little space for a world of ideas", "بين يديك كتاب،": "A book in your hands,", "وأمامك": "a new", "عالم جديد.": "world ahead.", "في ورّاق، نقرّبك من الكتب التي تستحق وقتك. اكتشفي حكاية تلهمك، وفكرة توسّع أفقك، وصفحة تعودين إليها.": "At Warraq, discover books worth your time. Find an inspiring story, a fresh perspective, and a page you will return to.", "تصفّحي الكتب": "Browse books", "تعرّفي على ورّاق": "About Warraq", "أدب وحكايات": "Literature & stories", "معرفة وثقافة": "Knowledge & culture", "تأمل وتطوير": "Reflection & growth", "اقرئي شيئًا جميلًا اليوم.": "Read something wonderful today.", "لماذا ورّاق؟": "Why Warraq?", "القراءة تبدأ بالفضول.": "Reading begins with curiosity.", "ورّاق مكتبة تعريفية عربية تجمع مقترحات للقراءة في مكان واحد، لتساعد القارئة على التعرف إلى الكتب واختيار ما يناسب اهتماماتها. هنا نعرض نبذة عن كل كتاب ومؤلفه، ونترك لك متعة اكتشافه.": "Warraq brings reading suggestions together in one place to help you discover books that match your interests. Explore a short introduction to each book and its author, then enjoy discovering the rest.", "على رفّ ورّاق": "On the Warraq shelf", "اختاري قراءتك القادمة": "Find your next read", "كتب مختلفة، وفضول يجمعها.": "Different books. A shared curiosity.", "تصفية الكتب حسب القسم": "Filter books by category", "الكل": "All", "أدب": "Literature", "معرفة": "Knowledge", "تطوير الذات": "Personal growth", "الأيام": "The Days", "طه حسين": "Taha Hussein", "سيرة أدبية تستعيد رحلة الطفولة والتعلم والإصرار على المعرفة.": "A literary autobiography about childhood, learning, and the determination to seek knowledge.", "كليلة ودمنة": "Kalila and Dimna", "ابن المقفع": "Ibn al-Muqaffa", "حكايات على ألسنة الحيوانات تفتح باب التأمل في الحكمة والسلوك.": "Animal fables that invite reflection on wisdom and human behaviour.", "مقدمة ابن خلدون": "The Muqaddimah", "ابن خلدون": "Ibn Khaldun", "مدخل إلى أفكار العمران والاجتماع وقراءة أحوال المجتمعات.": "An introduction to ideas about civilisation, society, and how communities develop.", "صيد الخاطر": "Sayd al-Khatir", "ابن الجوزي": "Ibn al-Jawzi", "خواطر وتأملات في النفس والعلم والعمل وحسن استثمار الوقت.": "Reflections on the self, learning, work, and making good use of time.", "أغلفة الكتب تصاميم خاصة بالموقع، وليست أغلفة طبعات منشورة.": "These book covers were designed for this website; they are not covers of published editions.", "عادة بسيطة، أثر جميل": "A small habit, a lasting reward", "امنحي القراءة وقتًا من يومك.": "Make a little time to read.", "ابدئي بصفحات قليلة، ودوّني فكرة لفتت انتباهك، ثم اختاري موعدًا ثابتًا تعودين فيه إلى كتابك.": "Start with a few pages, write down an idea that catches your attention, and choose a regular time to return to your book.", "«وخير جليس في الزمان كتاب»": "“The finest companion is a book.”", "المتنبي": "Al-Mutanabbi", "كل كتاب بداية لحكاية جديدة.": "Every book is the beginning of a new story.", "تواصلي معنا": "Get in touch", "يسعدنا استقبال ملاحظاتك في مناقشة المشروع.": "We welcome your feedback during the project discussion.", "إعداد: هنادي مريبد الشراري · أميره مصبح الشراري": "Prepared by: Hanadi Muraibid Alsharari · Amirah Musbah Alsharari", "إشراف: أ. مرام الشمري": "Supervised by: Ms. Maram Alshammari", "© 2026 ورّاق. جميع حقوق تصميم الموقع محفوظة.": "© 2026 Warraq. All website design rights reserved.", "مشروع مبادئ برمجة صفحات الإنترنت": "Web Page Programming Fundamentals Project", "أهلًا بك في ورّاق": "Welcome to Warraq", "عودي إلى عالم": "Return to a world of", "الكتب والأفكار.": "books and ideas.", "كل رحلة قراءة": "Every reading journey", "تبدأ بصفحة.": "begins with a page.", "أدب يلهمك، ومعرفة ترافقك، ومساحة لفضولك.": "Inspiring literature, lasting knowledge, and room for curiosity.", "مرحبًا بعودتك، أدخلي بيانات الدخول.": "Welcome back. Enter your sign-in details.", "أدخلي بياناتك في الحقول التالية.": "Enter your details in the fields below.", "اسم المستخدم": "Username", "اكتبي اسم المستخدم": "Enter your username", "كلمة المرور": "Password", "8 أحرف على الأقل": "At least 8 characters", "إظهار": "Show", "إخفاء": "Hide", "استخدمي كلمة مرور من 8 أحرف على الأقل.": "Use a password with at least 8 characters.", "دخول": "Sign in", "ليس لديك حساب؟": "New to Warraq?", "أنشئي حسابًا": "Create an account", "لديك حساب؟": "Already have an account?", "سجّلي الدخول": "Sign in", "صفحة تعليمية لعرض النموذج والتحقق من الحقول؛ لا تنشئ حسابًا فعليًا ولا تحفظ كلمة المرور.": "This educational form checks the fields only. It does not create an account or store your password.", "الاسم الكامل": "Full name", "اكتبي اسمك الكامل": "Enter your full name", "البريد الإلكتروني": "Email address", "تم التحقق من الحقول بنجاح. هذا النموذج تعليمي ولا ينشئ حسابًا فعليًا أو يسجّل الدخول.": "The fields have been checked successfully. This educational form does not create an account or sign you in.", "غلاف كتاب الأيام": "Cover design for The Days", "غلاف كتاب كليلة ودمنة": "Cover design for Kalila and Dimna", "غلاف كتاب من مكتبة ورّاق": "Book cover from the Warraq library", "غلاف مصمم لكتاب الأيام للمؤلف طه حسين": "Cover design for The Days by Taha Hussein", "غلاف مصمم لكتاب الأيام للمؤلف ابن المقفع": "Cover design for The Days by Ibn al-Muqaffa", "غلاف مصمم لكتاب الأيام للمؤلف ابن خلدون": "Cover design for The Days by Ibn Khaldun", "غلاف مصمم لكتاب الأيام للمؤلف ابن الجوزي": "Cover design for The Days by Ibn al-Jawzi", "غلاف مصمم لكتاب كليلة ودمنة للمؤلف طه حسين": "Cover design for Kalila and Dimna by Taha Hussein", "غلاف مصمم لكتاب كليلة ودمنة للمؤلف ابن المقفع": "Cover design for Kalila and Dimna by Ibn al-Muqaffa", "غلاف مصمم لكتاب كليلة ودمنة للمؤلف ابن خلدون": "Cover design for Kalila and Dimna by Ibn Khaldun", "غلاف مصمم لكتاب كليلة ودمنة للمؤلف ابن الجوزي": "Cover design for Kalila and Dimna by Ibn al-Jawzi", "غلاف مصمم لكتاب مقدمة ابن خلدون للمؤلف طه حسين": "Cover design for The Muqaddimah by Taha Hussein", "غلاف مصمم لكتاب مقدمة ابن خلدون للمؤلف ابن المقفع": "Cover design for The Muqaddimah by Ibn al-Muqaffa", "غلاف مصمم لكتاب مقدمة ابن خلدون للمؤلف ابن خلدون": "Cover design for The Muqaddimah by Ibn Khaldun", "غلاف مصمم لكتاب مقدمة ابن خلدون للمؤلف ابن الجوزي": "Cover design for The Muqaddimah by Ibn al-Jawzi", "غلاف مصمم لكتاب صيد الخاطر للمؤلف طه حسين": "Cover design for Sayd al-Khatir by Taha Hussein", "غلاف مصمم لكتاب صيد الخاطر للمؤلف ابن المقفع": "Cover design for Sayd al-Khatir by Ibn al-Muqaffa", "غلاف مصمم لكتاب صيد الخاطر للمؤلف ابن خلدون": "Cover design for Sayd al-Khatir by Ibn Khaldun", "غلاف مصمم لكتاب صيد الخاطر للمؤلف ابن الجوزي": "Cover design for Sayd al-Khatir by Ibn al-Jawzi"};
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  let language = 'ar';
  try { if (localStorage.getItem('warraq-language') === 'en') language = 'en'; } catch (_) {}
  const translate = value => language === 'en' ? (dictionary[value] || value) : value;
  function applyLanguage(next) {
    language = next === 'en' ? 'en' : 'ar';
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script, style, #language-toggle')) continue;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const original = originalText.get(node);
      const trimmed = original.trim();
      if (dictionary[trimmed]) node.nodeValue = original.replace(trimmed, translate(trimmed));
    }
    document.querySelectorAll('[placeholder], [alt], [aria-label]').forEach(element => {
      if (element.id === 'language-toggle') return;
      if (!originalAttributes.has(element)) {
        const values = {};
        ['placeholder','alt','aria-label'].forEach(name => {
          if (element.hasAttribute(name)) values[name] = element.getAttribute(name);
        });
        originalAttributes.set(element, values);
      }
      Object.entries(originalAttributes.get(element)).forEach(([name,value]) => element.setAttribute(name, translate(value)));
    });
    document.querySelectorAll('img[src$=".svg"]').forEach(img => {
      const source = img.getAttribute('src').replace('-en.svg', '.svg');
      if (/assets\/(days|kalila|muqaddima|sayd)\.svg$/.test(source)) img.setAttribute('src', language === 'en' ? source.replace('.svg','-en.svg') : source);
    });
    const button = document.getElementById('language-toggle');
    button.textContent = language === 'ar' ? 'English' : 'عربي';
    button.lang = language === 'ar' ? 'en' : 'ar';
    button.setAttribute('aria-label', language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية');
    const passwordButton = document.querySelector('.password-toggle');
    if (passwordButton) passwordButton.textContent = translate(document.getElementById('password').type === 'text' ? 'إخفاء' : 'إظهار');
    const status = document.querySelector('.form-status');
    if (status && !status.hidden) status.textContent = translate('تم التحقق من الحقول بنجاح. هذا النموذج تعليمي ولا ينشئ حسابًا فعليًا أو يسجّل الدخول.');
    const title = location.pathname.endsWith('login.html') ? 'تسجيل الدخول' : location.pathname.endsWith('register.html') ? 'إنشاء حساب' : 'الرئيسية';
    document.title = translate(title) + ' | ' + translate('ورّاق');
    document.querySelector('meta[name="description"]').content = language === 'ar' ? 'ورّاق: مكتبة عربية لاكتشاف كتب الأدب والمعرفة وتطوير الذات.' : 'Warraq: discover literature, knowledge, and personal growth books.';
    try { localStorage.setItem('warraq-language', language); } catch (_) {}
  }
  window.WarraqI18n = { t: translate, apply: () => applyLanguage(language), get language() { return language; } };
  document.getElementById('language-toggle').addEventListener('click', () => applyLanguage(language === 'ar' ? 'en' : 'ar'));
  applyLanguage(language);
})();
