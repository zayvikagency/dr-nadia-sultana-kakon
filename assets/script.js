(function () {
  "use strict";

  var WA_SERIAL = '8801933258411';
  var STORAGE_KEY = 'nsk_serial_records_v1';
  var currentLang = localStorage.getItem('nsk_lang') === 'en' ? 'en' : 'bn';

  var DAY_KEYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var WEEK_ROWS = [
    { key: 'Sat', bn: 'শনিবার', en: 'Saturday', bnTime: 'রাত ৯:০০ – ১০:৩০', enTime: '9:00 PM – 10:30 PM', open: true },
    { key: 'Sun', bn: 'রবিবার', en: 'Sunday', bnTime: 'রাত ৯:০০ – ১০:৩০', enTime: '9:00 PM – 10:30 PM', open: true },
    { key: 'Mon', bn: 'সোমবার', en: 'Monday', bnTime: 'রাত ৯:০০ – ১০:৩০', enTime: '9:00 PM – 10:30 PM', open: true },
    { key: 'Tue', bn: 'মঙ্গলবার', en: 'Tuesday', bnTime: 'রাত ৯:০০ – ১০:৩০', enTime: '9:00 PM – 10:30 PM', open: true },
    { key: 'Wed', bn: 'বুধবার', en: 'Wednesday', bnTime: 'রাত ৯:০০ – ১০:৩০', enTime: '9:00 PM – 10:30 PM', open: true },
    { key: 'Thu', bn: 'বৃহস্পতিবার', en: 'Thursday', bnTime: 'রাত ৯:০০ – ১০:৩০', enTime: '9:00 PM – 10:30 PM', open: true },
    { key: 'Fri', bn: 'শুক্রবার', en: 'Friday', bnTime: 'বন্ধ', enTime: 'Closed', open: false }
  ];

  var TEXT = {
    bn: {
      demoBar: 'ডেমো ওয়েবসাইট — ক্লায়েন্ট প্রিভিউ',
      demoContact: 'তথ্য আপডেট করতে যোগাযোগ: ০১৬৩১-২৯৩৫০৫',
      langBtn: 'English',
      brandName: 'ডা. নাদিয়া সুলতানা কাকন',
      brandSub: 'গাইনি, মেডিসিন ও জেনারেল ফিজিশিয়ান',
      navSchedule: 'সময়সূচি',
      navServices: 'চিকিৎসা',
      navAbout: 'পরিচিতি',
      navBlog: 'ব্লগ',
      navSerial: 'সিরিয়াল',
      navChamber: 'চেম্বার',
      headerCta: 'সিরিয়াল নিন',
      docName: 'ডা. নাদিয়া সুলতানা কাকন',
      docSpecialty: 'গাইনি এন্ড অবস, মেডিসিন, আর্থ্রাইটিস, ডায়াবেটিস ও শিশু রোগে অভিজ্ঞ',
      docDegrees: 'এমবিবিএস, এফসিপিএস (ফাইনাল পার্ট — গাইনি এন্ড অবস) • জেনারেল ফিজিশিয়ান',
      docPosition: 'ঢাকা মেডিকেল কলেজ হাসপাতাল, ঢাকা',
      docBmdc: 'BMDC রেজিঃ নং: A-108850',
      heroBookBtn: 'অনলাইনে সিরিয়াল নিন',
      heroCallBtn: 'কল করুন (০১৯৩৩-২৫৮৪১১)',
      heroNote: 'চেম্বার: মোক্তার ড্রাগস এন্ড চেম্বার, ১০৭ হাজী ওসমান গনি রোড, আলু বাজার, ঢাকা-১০০০।',
      schKicker: 'সময়সূচি ও ভিজিট ফি',
      schTitle: 'সাপ্তাহিক রোগী দেখার সময় ও ফি',
      schSub: 'শুক্রবার বাদে সপ্তাহে ৬ দিন (শনি থেকে বৃহস্পতিবার) রাত ৯:০০টা থেকে ১০:৩০টা পর্যন্ত রোগী দেখেন।',
      thDay: 'বার',
      thTime: 'সময়',
      thStatus: 'অবস্থা',
      feeNewLabel: 'পরামর্শ ফি (ভিজিট)',
      condKicker: 'চিকিৎসা ও পরামর্শ',
      condTitle: 'যেসব বিষয়ে পরামর্শ ও চিকিৎসা দেওয়া হয়',
      condSub: 'রোগীর লক্ষণ, পূর্বের রিপোর্ট ও শারীরিক অবস্থা পর্যালোচনা করে প্রয়োজনীয় পরামর্শ দেওয়া হয়।',
      c1t: 'গাইনি ও প্রসূতি সেবা (Gynae & Obs)',
      c1d: 'গর্ভকালীন চেকআপ, প্রসব-পরবর্তী পরামর্শ, অনিয়মিত মাসিক ও নারীস্বাস্থ্য সংক্রান্ত সমস্যা।',
      c2t: 'মেডিসিন ও জেনারেল ফিজিশিয়ান',
      c2d: 'জ্বর, সর্দি-কাশি, গ্যাস্ট্রিক, উচ্চ রক্তচাপ, রক্তস্বল্পতা ও সাধারণ শারীরিক অসুস্থতা।',
      c3t: 'ডায়াবেটিস ও হরমোন পর্যবেক্ষণ',
      c3d: 'রক্তের শর্করা নিয়ন্ত্রণ, খাদ্যতালিকা নির্দেশনা ও নিয়মিত ফলোআপ পরামর্শ।',
      c4t: 'আর্থ্রাইটিস (বাত ও জয়েন্ট ব্যথা)',
      c4d: 'কোমর, হাঁটু, ঘাড় ও গিঁটের ব্যথা এবং দীর্ঘমেয়াদি বাতজনিত জটিলতায় মূল্যায়ন।',
      c5t: 'শিশু স্বাস্থ্য পরামর্শ (Pediatrics)',
      c5d: 'শিশুর জ্বর, ঠান্ডা-কাশি, পেটের সমস্যা, ওজন-পুষ্টি ও সাধারণ স্বাস্থ্য পরীক্ষা।',
      c6t: 'নিয়মিত ফলোআপ ও রিপোর্ট পর্যালোচনা',
      c6d: 'প্যাথলজি রিপোর্ট বিশ্লেষণ, চলমান ওষুধ সমন্বয় এবং প্রাথমিক স্বাস্থ্যবিধি নির্দেশনা।',
      abtKicker: 'ডাক্তার পরিচিতি',
      abtTitle: 'সংক্ষিপ্ত পরিচিতি ও অভিজ্ঞতা',
      abtP1: 'ডা. নাদিয়া সুলতানা কাকন (এমবিবিএস, এফসিপিএস ফাইনাল পার্ট — গাইনি এন্ড অবস; BMDC রেজিঃ নং: A-108850) ঢাকা মেডিকেল কলেজ হাসপাতালে কর্মরত ও প্রশিক্ষিত চিকিৎসক এবং অভিজ্ঞ জেনারেল ফিজিশিয়ান।',
      abtP2: 'নিয়মিত চেম্বারে তিনি গাইনি ও প্রসূতি সংক্রান্ত সমস্যার পাশাপাশি মেডিসিন, আর্থ্রাইটিস (বাত-ব্যথা), ডায়াবেটিস ও শিশু রোগের চিকিৎসা পরামর্শ প্রদান করেন।',
      bvKicker: 'অভিভাবক ও রোগীর প্রস্তুতি',
      bvTitle: 'চেম্বারে আসার আগে যা সাথে রাখবেন',
      bv1: 'আগের চিকিৎসকের প্রেসক্রিপশন ও মেডিকেল রিপোর্ট',
      bv2: 'বর্তমানে চলমান সব ওষুধের নাম বা প্যাকেট',
      bv3: 'গর্ভবতী হলে ANC কার্ড / আল্ট্রাসাউন্ড ও শিশুর টিকা কার্ড',
      bv4: 'ডায়াবেটিস বা প্রেসারের সাম্প্রতিক রিডিং থাকলে লিখে আনুন',
      serKicker: 'অনলাইন সিরিয়াল',
      serTitle: 'সিরিয়াল নিন ও যাচাই করুন',
      serSub: 'শুক্রবার বাদে যেকোনো খোলা দিনের তারিখ বেছে ফরম পূরণ করলে ডেমো টোকেন তৈরি হবে এবং WhatsApp (01933-258411)-এ পাঠাতে পারবেন।',
      lblDate: 'তারিখ নির্বাচন করুন (শুক্রবার বন্ধ) *',
      lblName: 'রোগীর নাম *',
      lblAge: 'বয়স *',
      lblPhone: 'মোবাইল নম্বর *',
      lblProblem: 'সমস্যার সংক্ষেপ (ঐচ্ছিক)',
      btnSerialSubmit: 'টোকেন নিন ও WhatsApp-এ পাঠান',
      lkpTitle: 'সিরিয়াল যাচাই করুন',
      lkpDesc: 'সিরিয়াল নেওয়ার সময় ব্যবহৃত মোবাইল নম্বর দিয়ে এই ব্রাউজারে সংরক্ষিত টোকেন দেখুন।',
      btnLookup: 'খুঁজুন',
      blogKicker: 'স্বাস্থ্য পরামর্শ ব্লগ',
      blogTitle: 'রোগী ও পরিবারের জন্য প্রয়োজনীয় স্বাস্থ্য তথ্য',
      blogSub: 'গর্ভকালীন যত্ন, ডায়াবেটিস, বাত-ব্যথা ও শিশুদের সাধারণ অসুস্থতা নিয়ে সহজ বাংলা গাইড।',
      blogAllBtn: 'সবগুলো ব্লগ পড়ুন →',
      faqKicker: 'সাধারণ জিজ্ঞাসা',
      faqTitle: 'সচরাচর জিজ্ঞাসিত প্রশ্ন ও উত্তর',
      q1: 'কোন কোন দিন চেম্বার খোলা থাকে?',
      a1: 'শুক্রবার বাদে সপ্তাহে ৬ দিন (শনিবার থেকে বৃহস্পতিবার) রাত ৯:০০টা থেকে রাত ১০:৩০টা পর্যন্ত রোগী দেখা হয়।',
      q2: 'পরামর্শ ফি কত টাকা?',
      a2: 'চেম্বারে পরামর্শ ফি ৳৩৫০ টাকা।',
      q3: 'সিরিয়াল কীভাবে নেওয়া যায়?',
      a3: 'ওপরের ফরমে তারিখ ও তথ্য পূরণ করে WhatsApp-এ পাঠাতে পারেন, অথবা 01933-258411 ও 01977-258411 নম্বরে কল করে সিরিয়াল নিতে পারেন।',
      q4: 'চেম্বারের অবস্থান কোথায়?',
      a4: 'মোক্তার ড্রাগস এন্ড চেম্বার, ১০৭ হাজী ওসমান গনি রোড, আলু বাজার পুকুর পাড়, ঢাকা-১০০০।',
      chmKicker: 'চেম্বার ও যোগাযোগ',
      chmTitle: 'মোক্তার ড্রাগস এন্ড চেম্বারের ঠিকানা ও ফোন',
      mapBtn: 'Google Maps-এ দেখুন →',
      chamberPlaceholder: 'চেম্বারের ছবি এখানে বসবে'
    },
    en: {
      demoBar: 'Demo Website — Client Preview',
      demoContact: 'To update details: 01631-293505',
      langBtn: 'বাংলা',
      brandName: 'Dr. Nadia Sultana Kakon',
      brandSub: 'Gynae, Medicine & General Physician',
      navSchedule: 'Schedule',
      navServices: 'Care Areas',
      navAbout: 'About',
      navBlog: 'Blog',
      navSerial: 'Serial',
      navChamber: 'Chamber',
      headerCta: 'Book Serial',
      docName: 'Dr. Nadia Sultana Kakon',
      docSpecialty: 'Experienced in Gynae & Obs, Medicine, Arthritis, Diabetes & Pediatrics',
      docDegrees: 'MBBS, FCPS (Final Part — Gynae & Obs) • General Physician',
      docPosition: 'Dhaka Medical College Hospital, Dhaka',
      docBmdc: 'BMDC Reg: A-108850',
      heroBookBtn: 'Book Online Serial',
      heroCallBtn: 'Call Now (01933-258411)',
      heroNote: "Chamber: Mukter Drug's & Chamber, 107 Haji Osman Gani Road, Alu Bazar, Dhaka-1000.",
      schKicker: 'Schedule & Visit Fee',
      schTitle: 'Weekly Chamber Hours & Fee',
      schSub: 'Open 6 days a week (Saturday to Thursday), 9:00 PM – 10:30 PM. Closed on Fridays.',
      thDay: 'Day',
      thTime: 'Time',
      thStatus: 'Status',
      feeNewLabel: 'Consultation Fee',
      condKicker: 'Clinical Care',
      condTitle: 'Conditions & Consultations Managed',
      condSub: 'Consultations focus on clinical evaluation, report review, and patient-specific management.',
      c1t: 'Gynae & Obstetrics Care',
      c1d: 'Antenatal checkups, postnatal care, menstrual irregularities, and women’s health consultations.',
      c2t: 'Medicine & General Care',
      c2d: 'Fever, respiratory symptoms, gastric issues, hypertension, anemia, and general medical complaints.',
      c3t: 'Diabetes Follow-up',
      c3d: 'Blood glucose monitoring, lifestyle advice, and regular medication follow-up.',
      c4t: 'Arthritis & Joint Pain',
      c4d: 'Clinical evaluation for knee, back, neck, and joint discomfort.',
      c5t: 'Pediatrics (Child Health)',
      c5d: 'Childhood fever, cough/cold, tummy troubles, growth, and nutrition guidance.',
      c6t: 'Lab Reports & Regular Checkups',
      c6d: 'Diagnostic report review and ongoing health checkups.',
      abtKicker: 'Doctor Profile',
      abtTitle: 'About Dr. Nadia Sultana Kakon',
      abtP1: 'Dr. Nadia Sultana Kakon (MBBS, FCPS Final Part — Gynae & Obs; BMDC Reg: A-108850) is associated with Dhaka Medical College Hospital and practices as a General Physician.',
      abtP2: 'At her chamber, she provides consultations across Medicine, Gynae & Obs, Arthritis, Diabetes, and Pediatrics.',
      bvKicker: 'Before Visiting',
      bvTitle: 'What to Bring to Your Consultation',
      bv1: 'Previous prescriptions and diagnostic reports',
      bv2: 'Names or strips of currently taken medicines',
      bv3: 'ANC card / ultrasound reports (if pregnant) or vaccination card',
      bv4: 'Recent blood sugar or blood pressure readings if monitored at home',
      serKicker: 'Online Serial',
      serTitle: 'Request Online Serial & Verify Token',
      serSub: 'Select an open date (Sat–Thu) to generate a demo token and prefill WhatsApp (01933-258411).',
      lblDate: 'Select Date (Closed Friday) *',
      lblName: 'Patient Name *',
      lblAge: 'Age *',
      lblPhone: 'Mobile Number *',
      lblProblem: 'Brief Symptoms (Optional)',
      btnSerialSubmit: 'Get Token & Send via WhatsApp',
      lkpTitle: 'Verify Serial Token',
      lkpDesc: 'Enter the mobile number used during booking to check saved demo tokens in this browser.',
      btnLookup: 'Search',
      blogKicker: 'Health Blog',
      blogTitle: 'Practical Health Guides in Bangla',
      blogSub: 'Short educational articles on antenatal checkups, diabetes, joint pain, and child health.',
      blogAllBtn: 'View All Articles →',
      faqKicker: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      q1: 'Which days is the chamber open?',
      a1: 'Open 6 days a week (Saturday through Thursday), 9:00 PM to 10:30 PM. Closed on Fridays.',
      q2: 'What is the consultation fee?',
      a2: 'The consultation fee is ৳350 BDT.',
      q3: 'How do I book a serial?',
      a3: 'Use the online serial form above to send details via WhatsApp, or call 01933-258411 / 01977-258411.',
      q4: 'Where is the chamber located?',
      a4: "Mukter Drug's & Chamber, 107 Haji Osman Gani Road, Alu Bazar Pukur Par, Dhaka-1000.",
      chmKicker: 'Chamber & Contacts',
      chmTitle: "Mukter Drug's & Chamber Address & Phones",
      mapBtn: 'Open Google Maps →',
      chamberPlaceholder: 'Chamber photo will be placed here'
    }
  };

  function getDhakaParts(dObj) {
    var d = dObj || new Date();
    try {
      var fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Dhaka',
        year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', hour12: false
      });
      var parts = fmt.formatToParts(d);
      var m = {};
      parts.forEach(function (p) { m[p.type] = p.value; });
      return { ymd: m.year + '-' + m.month + '-' + m.day, dayKey: m.weekday.slice(0, 3), hour: parseInt(m.hour, 10) };
    } catch (e) {
      var b = new Date(d.getTime() + 6 * 3600 * 1000);
      return { ymd: b.toISOString().slice(0, 10), dayKey: DAY_KEYS[b.getUTCDay()], hour: b.getUTCHours() };
    }
  }

  function getSlotForDate(ymd) {
    if (!ymd) return null;
    var p = ymd.split('-').map(Number);
    var dt = new Date(Date.UTC(p[0], p[1] - 1, p[2], 6, 0, 0));
    var key = DAY_KEYS[dt.getUTCDay()];
    return WEEK_ROWS.find(function (w) { return w.key === key; }) || null;
  }

  function nextOpenDateYmd(startYmd) {
    var p = startYmd.split('-').map(Number);
    var ms = Date.UTC(p[0], p[1] - 1, p[2], 6, 0, 0);
    for (var i = 0; i < 8; i++) {
      var ymd = new Date(ms + i * 86400000).toISOString().slice(0, 10);
      var sl = getSlotForDate(ymd);
      if (sl && sl.open) return ymd;
    }
    return startYmd;
  }

  function renderSchedule(todayKey) {
    var tbody = document.getElementById('schedule-tbody');
    if (!tbody) return;
    var isEn = currentLang === 'en';
    tbody.innerHTML = '';
    WEEK_ROWS.forEach(function (row) {
      var tr = document.createElement('tr');
      if (row.key === todayKey) tr.className = 'is-today';
      var td1 = document.createElement('td');
      td1.textContent = isEn ? row.en : row.bn;
      if (row.key === todayKey) {
        var tag = document.createElement('span');
        tag.className = 'today-tag';
        tag.textContent = isEn ? 'Today' : 'আজ';
        td1.appendChild(tag);
      }
      var td2 = document.createElement('td');
      td2.className = 'num';
      td2.textContent = isEn ? row.enTime : row.bnTime;
      var td3 = document.createElement('td');
      var sp = document.createElement('span');
      sp.className = row.open ? 'badge-open' : 'badge-closed';
      sp.textContent = row.open ? (isEn ? 'Open' : 'খোলা') : (isEn ? 'Closed' : 'বন্ধ');
      td3.appendChild(sp);
      tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3);
      tbody.appendChild(tr);
    });
  }

  function updateStatusPill(todayKey) {
    var pill = document.getElementById('hero-status-pill');
    var txt = document.getElementById('hero-status-text');
    if (!pill || !txt) return;
    var isEn = currentLang === 'en';
    if (todayKey === 'Fri') {
      pill.className = 'status-pill is-closed';
      txt.textContent = isEn ? 'Closed Today (Opens Saturday 9:00 PM)' : 'আজ শুক্রবার চেম্বার বন্ধ • শনিবার রাত ৯:০০টায় খুলবে';
    } else {
      pill.className = 'status-pill is-open';
      txt.textContent = isEn ? 'Open Today • 9:00 PM – 10:30 PM' : 'আজ চেম্বার খোলা • রাত ৯:০০ – ১০:৩০টা';
    }
  }

  function updateDatePreview() {
    var inp = document.getElementById('f-date');
    var box = document.getElementById('slot-preview');
    if (!inp || !box) return;
    var sl = getSlotForDate(inp.value);
    var isEn = currentLang === 'en';
    if (!sl || !sl.open) {
      box.className = 'slot-preview is-warn';
      box.textContent = isEn ? 'Friday is closed. Please choose Sat–Thu.' : 'শুক্রবার চেম্বার বন্ধ থাকে। দয়া করে শনি থেকে বৃহস্পতিবারের তারিখ বেছে নিন।';
    } else {
      box.className = 'slot-preview';
      box.textContent = isEn
        ? sl.en + ' • ' + sl.enTime + ' • Fee: ৳350'
        : sl.bn + ' • ' + sl.bnTime + ' • ফি: ৳৩৫০';
    }
  }

  function applyLang() {
    var dict = TEXT[currentLang];
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    var todayKey = getDhakaParts().dayKey;
    renderSchedule(todayKey);
    updateStatusPill(todayKey);
    updateDatePreview();
  }

  function loadRecords() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveRecords(arr) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  function init() {
    var dhaka = getDhakaParts();

    var mBtn = document.getElementById('menu-toggle');
    var mNav = document.getElementById('mobile-nav');
    if (mBtn && mNav) {
      mBtn.addEventListener('click', function () {
        var open = mNav.hidden;
        mNav.hidden = !open;
        mBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { mNav.hidden = true; mBtn.setAttribute('aria-expanded', 'false'); });
      });
    }

    document.getElementById('lang-toggle')?.addEventListener('click', function () {
      currentLang = currentLang === 'bn' ? 'en' : 'bn';
      localStorage.setItem('nsk_lang', currentLang);
      applyLang();
    });

    var dateInp = document.getElementById('f-date');
    if (dateInp) {
      dateInp.min = dhaka.ymd;
      dateInp.value = nextOpenDateYmd(dhaka.ymd);
      dateInp.addEventListener('change', updateDatePreview);
    }

    var form = document.getElementById('serial-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = document.getElementById('form-error');
        var tkCard = document.getElementById('token-card');
        err.hidden = true; tkCard.hidden = true;
        var isEn = currentLang === 'en';

        var dVal = dateInp.value;
        var sl = getSlotForDate(dVal);
        if (!dVal || dVal < dhaka.ymd || !sl || !sl.open) {
          err.textContent = isEn ? 'Please select an open date (Sat–Thu).' : 'শুক্রবার বাদে শনি থেকে বৃহস্পতিবারের মধ্যে সঠিক তারিখ বেছে নিন।';
          err.hidden = false;
          return;
        }
        var pName = document.getElementById('f-name').value.trim();
        var pAge = document.getElementById('f-age').value.trim();
        var pPhone = document.getElementById('f-phone').value.trim().replace(/\D+/g, '');
        var pProb = document.getElementById('f-problem').value.trim();

        if (pName.length < 2 || !pAge || pPhone.length < 10) {
          err.textContent = isEn ? 'Please enter patient name, age, and valid mobile number.' : 'অনুগ্রহ করে রোগীর নাম, বয়স ও সঠিক মোবাইল নম্বর দিন।';
          err.hidden = false;
          return;
        }

        var recs = loadRecords();
        var seq = recs.filter(function (r) { return r.date === dVal; }).length + 1;
        var token = 'NSK-' + dVal.replace(/-/g, '').slice(4) + '-' + (seq < 10 ? '0' : '') + seq;
        recs.push({ token: token, date: dVal, dayBn: sl.bn, name: pName, age: pAge, phone: pPhone, problem: pProb });
        saveRecords(recs);

        tkCard.textContent = '';
        var st = document.createElement('strong');
        st.textContent = isEn ? 'Demo Serial Token: ' + token : 'সিরিয়াল টোকেন তৈরি হয়েছে (ডেমো): ' + token;
        var dv = document.createElement('div');
        dv.textContent = pName + ' (' + pAge + ') • ' + dVal + ' (' + sl.bnTime + ') • ফি: ৳৩৫০';
        tkCard.appendChild(st); tkCard.appendChild(dv);
        tkCard.hidden = false;

        var waLines = [
          'আসসালামু আলাইকুম, ডা. নাদিয়া সুলতানা কাকন ম্যাডামের সিরিয়াল নিতে চাই।',
          'চেম্বার: মোক্তার ড্রাগস এন্ড চেম্বার',
          'টোকেন নং (ডেমো): ' + token,
          'তারিখ: ' + dVal + ' (' + sl.bn + ')',
          'সময়: ' + sl.bnTime,
          'রোগীর নাম: ' + pName,
          'বয়স: ' + pAge,
          'মোবাইল: ' + pPhone,
          'ফি: ৳৩৫০'
        ];
        if (pProb) waLines.push('সমস্যা: ' + pProb);
        window.open('https://wa.me/' + WA_SERIAL + '?text=' + encodeURIComponent(waLines.join('\n')), '_blank', 'noopener,noreferrer');
      });
    }

    var lkp = document.getElementById('lookup-form');
    if (lkp) {
      lkp.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = document.getElementById('lkp-phone').value.trim().replace(/\D+/g, '');
        var box = document.getElementById('lookup-result');
        box.textContent = '';
        if (q.length < 10) {
          box.textContent = 'সম্পূর্ণ মোবাইল নম্বর দিন।'; box.hidden = false; return;
        }
        var found = loadRecords().filter(function (r) { return r.phone === q; });
        if (!found.length) {
          box.textContent = 'এই ব্রাউজারে উক্ত নম্বরে কোনো সিরিয়াল পাওয়া যায়নি।'; box.hidden = false; return;
        }
        found.slice().reverse().forEach(function (m) {
          var div = document.createElement('div');
          div.style.padding = '6px 0'; div.style.borderBottom = '1px solid #E2E8F0';
          div.textContent = m.token + ' — ' + m.name + ' (' + m.date + ', ' + m.dayBn + ')';
          box.appendChild(div);
        });
        box.hidden = false;
      });
    }

    var bFilters = document.querySelectorAll('[data-blog-filter]');
    if (bFilters.length) {
      bFilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cat = btn.getAttribute('data-blog-filter');
          bFilters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
          document.querySelectorAll('[data-blog-cat]').forEach(function (card) {
            card.hidden = !(cat === 'all' || card.getAttribute('data-blog-cat') === cat);
          });
        });
      });
    }

    applyLang();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
