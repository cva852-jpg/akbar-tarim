<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#075e54" />
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/png" href="icon-192.png" />
  <link rel="apple-touch-icon" href="icon-192.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet" />
  <title>أخبار تريم والمدن — خدمات ودليل ذكي</title>
  <style>
    :root {
      --primary: #075e54;
      --primary-dark: #04433b;
      --wa-green: #25d366;
      --wa-green-dark: #1bb855;
      --call-blue: #1d6fd8;
      --call-blue-soft: #e8f1fd;
      --bg-page: #f6f8fa;
      --card-bg: #ffffff;
      --text-main: #111b21;
      --text-muted: #5b6b73;
      --border-light: #e5eaef;
      --soft-green: #eaf7ef;
      --danger: #d92d20;
      --danger-soft: #fef3f2;
      --warn-bg: #fffbeb;
      --warn-border: #fde68a;
      --warn-text: #92400e;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: "Tajawal", "Segoe UI", Tahoma, sans-serif;
    }

    body {
      background-color: var(--bg-page);
      color: var(--text-main);
      line-height: 1.55;
      padding-bottom: 48px;
    }

    /* الشريط العلوي المدمج */
    .topbar {
      background: linear-gradient(135deg, var(--primary), var(--primary-dark));
      color: #ffffff;
      padding: 12px 14px;
      position: sticky;
      top: 0;
      z-index: 30;
      box-shadow: 0 2px 10px rgba(4, 67, 59, 0.16);
    }

    .topbar-inner {
      max-width: 780px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .brand-box {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .brand-box img {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      object-fit: cover;
      background: #ffffff;
      border: 1.5px solid rgba(255, 255, 255, 0.4);
      flex-shrink: 0;
    }

    .brand-text h1 {
      font-size: 1.02rem;
      font-weight: 800;
      line-height: 1.2;
    }

    .brand-text span {
      font-size: 0.74rem;
      color: #d6f8dd;
      display: block;
    }

    .topbar-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .city-select {
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.35);
      border-radius: 9px;
      padding: 6px 10px;
      font-size: 0.84rem;
      font-weight: 700;
      outline: none;
      cursor: pointer;
    }

    .city-select option {
      color: var(--text-main);
      background: #ffffff;
    }

    .lock-btn {
      background: rgba(255, 255, 255, 0.16);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.35);
      border-radius: 9px;
      width: 34px;
      height: 34px;
      font-size: 0.95rem;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease;
    }

    .lock-btn:hover {
      background: rgba(255, 255, 255, 0.26);
    }

    .container {
      max-width: 780px;
      margin: 12px auto 0;
      padding: 0 12px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    /* شريط الأخبار العاجلة */
    .breaking-bar {
      background: #ffffff;
      border: 1px solid var(--border-light);
      border-right: 4px solid var(--danger);
      border-radius: 12px;
      padding: 9px 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.84rem;
      box-shadow: 0 1px 4px rgba(17, 27, 33, 0.04);
    }

    .breaking-tag {
      background: var(--danger-soft);
      color: var(--danger);
      font-weight: 800;
      font-size: 0.74rem;
      padding: 2px 8px;
      border-radius: 999px;
      white-space: nowrap;
    }

    .breaking-text {
      color: var(--text-main);
      font-weight: 500;
      flex: 1;
    }

    /* شريط الصرف والحاسبة الفورية */
    .fx-bar {
      background: var(--card-bg);
      border: 1px solid var(--border-light);
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      box-shadow: 0 1px 4px rgba(17, 27, 33, 0.04);
    }

    .fx-summary {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .fx-badge {
      background: #f2f5f8;
      border: 1px solid #dde4eb;
      border-radius: 8px;
      padding: 3px 9px;
      color: var(--text-main);
    }

    .fx-toggle-btn {
      background: var(--soft-green);
      color: var(--primary-dark);
      border: 1px solid #bce5cb;
      border-radius: 9px;
      padding: 6px 12px;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
    }

    .fx-calc-drawer {
      display: none;
      width: 100%;
      background: #f9fbfc;
      border: 1px solid var(--border-light);
      border-radius: 10px;
      padding: 12px;
      margin-top: 6px;
      flex-direction: column;
      gap: 10px;
    }

    .fx-calc-drawer.open {
      display: flex;
    }

    .quick-chips {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .chip {
      background: #ffffff;
      border: 1px solid #d5dfe7;
      color: var(--text-main);
      border-radius: 999px;
      padding: 4px 11px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }

    .chip.active {
      background: var(--primary);
      color: #ffffff;
      border-color: var(--primary);
    }

    .calc-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .calc-output {
      background: #ffffff;
      border: 1px solid #c3e4d0;
      color: var(--primary-dark);
      border-radius: 9px;
      padding: 9px 12px;
      font-weight: 800;
      font-size: 0.94rem;
      text-align: center;
    }

    /* شريط التنقل الأفقي السريع في نفس الصفحة */
    .nav-strip {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 4px;
      scrollbar-width: none;
    }

    .nav-strip::-webkit-scrollbar {
      display: none;
    }

    .nav-pill {
      background: var(--card-bg);
      color: var(--text-muted);
      border: 1px solid var(--border-light);
      border-radius: 999px;
      padding: 8px 14px;
      font-size: 0.84rem;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s ease;
    }

    .nav-pill.active {
      background: var(--primary);
      color: #ffffff;
      border-color: var(--primary);
      box-shadow: 0 2px 8px rgba(7, 94, 84, 0.16);
    }

    /* الأقسام والنماذج المدمجة */
    .section-block {
      display: none;
      flex-direction: column;
      gap: 10px;
    }

    .section-block.active {
      display: flex;
    }

    .section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 2px 2px;
    }

    .section-head h2 {
      font-size: 0.96rem;
      font-weight: 800;
      color: var(--text-main);
    }

    .add-pill-btn {
      background: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 9px;
      padding: 6px 12px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }

    .inline-form {
      display: none;
      background: var(--card-bg);
      border: 1px solid var(--border-light);
      border-radius: 12px;
      padding: 12px;
      flex-direction: column;
      gap: 9px;
      box-shadow: 0 2px 8px rgba(17, 27, 33, 0.05);
    }

    .inline-form.open {
      display: flex;
    }

    .form-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    input,
    select,
    textarea {
      width: 100%;
      padding: 9px 11px;
      border: 1px solid #d4dde4;
      border-radius: 9px;
      font-size: 0.88rem;
      color: var(--text-main);
      background: #fbfcfd;
      outline: none;
    }

    input:focus,
    select:focus,
    textarea:focus {
      border-color: var(--primary);
      background: #ffffff;
    }

    textarea {
      min-height: 76px;
      resize: vertical;
    }

    .submit-green-btn {
      background: var(--wa-green);
      color: #ffffff;
      border: none;
      border-radius: 9px;
      padding: 10px 14px;
      font-size: 0.88rem;
      font-weight: 800;
      cursor: pointer;
      width: 100%;
    }

    .submit-green-btn:hover {
      background: var(--wa-green-dark);
    }

    /* بطاقة أفقية مدمجة وأنيقة */
    .compact-card {
      background: var(--card-bg);
      border: 1px solid var(--border-light);
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      box-shadow: 0 1px 4px rgba(17, 27, 33, 0.04);
    }

    .compact-right {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
      flex: 1;
    }

    .compact-title-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .compact-name {
      font-size: 0.92rem;
      font-weight: 800;
      color: var(--text-main);
    }

    .mini-badge {
      background: var(--soft-green);
      color: var(--primary-dark);
      font-size: 0.72rem;
      font-weight: 700;
      padding: 1px 8px;
      border-radius: 999px;
    }

    .city-badge {
      background: #eef2f6;
      color: #36454f;
      font-size: 0.72rem;
      font-weight: 700;
      padding: 1px 8px;
      border-radius: 999px;
    }

    .compact-sub {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .compact-actions {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-shrink: 0;
    }

    .icon-wa {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--wa-green);
      color: #ffffff;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.95rem;
      border: none;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(37, 211, 102, 0.28);
    }

    .icon-call {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--call-blue-soft);
      color: var(--call-blue);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.92rem;
      border: 1px solid #c9defa;
      cursor: pointer;
    }

    .del-owner-btn {
      background: var(--danger-soft);
      color: var(--danger);
      border: 1px solid #fecdca;
      border-radius: 8px;
      padding: 4px 8px;
      font-size: 0.74rem;
      font-weight: 800;
      cursor: pointer;
    }

    /* صندوق تثبيت PWA المدمج */
    .install-strip {
      background: var(--soft-green);
      border: 1px solid #b8e3c8;
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .install-strip-text strong {
      font-size: 0.88rem;
      color: var(--primary-dark);
      display: block;
    }

    .install-strip-text span {
      font-size: 0.78rem;
      color: var(--text-muted);
    }

    .install-mini-btn {
      background: var(--primary);
      color: #ffffff;
      border: none;
      border-radius: 9px;
      padding: 7px 12px;
      font-size: 0.8rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }

    .notice-banner {
      background: var(--warn-bg);
      border: 1px solid var(--warn-border);
      color: var(--warn-text);
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 0.83rem;
      font-weight: 700;
      display: none;
      flex-direction: column;
      gap: 6px;
    }

    .notice-banner.show {
      display: flex;
    }

    .empty-msg {
      text-align: center;
      color: var(--text-muted);
      font-size: 0.86rem;
      padding: 18px 10px;
      background: var(--card-bg);
      border: 1px dashed var(--border-light);
      border-radius: 12px;
    }

    /* لوحة تحكم المسؤول في نفس الصفحة */
    .admin-panel {
      display: none;
      background: var(--card-bg);
      border: 1.5px solid var(--primary);
      border-radius: 14px;
      padding: 14px;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 6px 20px rgba(7, 94, 84, 0.12);
    }

    .admin-panel.open {
      display: flex;
    }

    .admin-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border-bottom: 1px solid var(--border-light);
      padding-bottom: 8px;
    }

    .admin-top h2 {
      font-size: 0.98rem;
      font-weight: 800;
      color: var(--primary-dark);
    }

    .admin-close-btn {
      background: #f2f4f7;
      color: var(--text-main);
      border: none;
      border-radius: 8px;
      padding: 4px 10px;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }

    .approve-btn {
      background: #12b76a;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
    }

    .reject-btn {
      background: var(--danger);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
    }

    @media (max-width: 520px) {
      .form-row-2,
      .calc-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>

  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand-box">
        <img src="icon-192.png" alt="شعار أخبار تريم" onerror="this.style.display='none'" />
        <div class="brand-text">
          <h1>أخبار تريم والمدن</h1>
          <span id="cloudStatusLabel">خدمات وتواصل مباشر</span>
        </div>
      </div>

      <div class="topbar-controls">
        <select id="cityFilterSelect" class="city-select" aria-label="اختر المدينة" onchange="onCityChange(this.value)">
          <option value="الكل">كل المدن</option>
          <option value="تريم">تريم</option>
          <option value="سيئون">سيئون</option>
          <option value="شبام">شبام</option>
          <option value="القطن">القطن</option>
          <option value="المكلا">المكلا</option>
          <option value="الشحر">الشحر</option>
          <option value="عدن">عدن</option>
          <option value="صنعاء">صنعاء</option>
        </select>

        <button type="button" class="lock-btn" onclick="openAdminGate()" title="لوحة الإدارة" aria-label="لوحة الإدارة">🔒</button>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- تنبيهات المستخدم بعد إرسال طلب بانتظار الموافقة -->
    <div class="notice-banner" id="pendingNotice">
      <span id="pendingNoticeText">تم إرسال طلبك للإدارة وسيظهر للجميع فور الموافقة عليه.</span>
      <div>
        <a id="pendingWaPing" class="icon-wa" style="width:auto; border-radius:8px; padding:4px 10px; font-size:0.78rem; font-weight:800;" href="#" target="_blank" rel="noopener">تنبيه الإدارة واتساب</a>
      </div>
    </div>

    <!-- لوحة تحكم المسؤول السرية (PIN: 1234) -->
    <section class="admin-panel" id="adminPanel">
      <div class="admin-top">
        <h2>🛡️ لوحة تحكم المسؤول</h2>
        <button type="button" class="admin-close-btn" onclick="closeAdminPanel()">إغلاق</button>
      </div>

      <div class="section-head">
        <h2>الطلبات الجديدة (قيد المراجعة)</h2>
      </div>
      <div id="adminPendingList" style="display:flex; flex-direction:column; gap:8px;"></div>

      <form class="inline-form open" style="box-shadow:none; background:#f8fafc;" onsubmit="adminSaveRatesAndNews(event)">
        <strong style="font-size:0.86rem; color:var(--primary-dark);">تحديث أسعار الصرف والخبر العاجل</strong>
        <div class="form-row-2">
          <input type="number" id="admSar" step="any" placeholder="سعر السعودي (ر.ي)" required />
          <input type="number" id="admUsd" step="any" placeholder="سعر الدولار (ر.ي)" required />
        </div>
        <input type="text" id="admBreaking" placeholder="نص الخبر العاجل..." required />
        <button type="submit" class="submit-green-btn">حفظ الصرف والخبر العاجل</button>
      </form>

      <form class="inline-form open" style="box-shadow:none; background:#f8fafc;" onsubmit="adminAddUtilityOrPharmacy(event)">
        <strong style="font-size:0.86rem; color:var(--primary-dark);">إضافة صيدلية مناوبة أو جدول كهرباء لمدينة</strong>
        <div class="form-row-2">
          <select id="admKind">
            <option value="pharmacy">صيدلية مناوبة</option>
            <option value="utility">كهرباء ومياه</option>
          </select>
          <select id="admCity">
            <option value="تريم">تريم</option>
            <option value="سيئون">سيئون</option>
            <option value="شبام">شبام</option>
            <option value="القطن">القطن</option>
            <option value="المكلا">المكلا</option>
            <option value="الشحر">الشحر</option>
            <option value="عدن">عدن</option>
            <option value="صنعاء">صنعاء</option>
          </select>
        </div>
        <input type="text" id="admItemTitle" placeholder="اسم الصيدلية أو الحي / جدول البرمجة" required />
        <input type="text" id="admItemDetail" placeholder="الحي أو ساعات المناوبة أو حالة الكهرباء" required />
        <input type="tel" id="admItemPhone" placeholder="رقم الواتساب (مثال: 967775035954)" />
        <button type="submit" class="submit-green-btn">نشر مباشرة للمدينة</button>
      </form>

      <div class="section-head">
        <h2>العناصر المنشورة (حذف فوري)</h2>
      </div>
      <div id="adminApprovedList" style="display:flex; flex-direction:column; gap:8px;"></div>
    </section>

    <!-- شريط الأخبار العاجلة -->
    <div class="breaking-bar">
      <span class="breaking-tag">عاجل</span>
      <span class="breaking-text" id="breakingNewsText">متابعة مستمرة لأخبار وخدمات المدن والمناطق.</span>
    </div>

    <!-- شريط أسعار الصرف وحاسبة العملات الفورية -->
    <section class="fx-bar" aria-label="أسعار الصرف">
      <div class="fx-summary">
        <span style="font-size:0.82rem; color:var(--primary-dark);">💱 الصرف:</span>
        <span class="fx-badge" id="fxSarBadge">السعودي: --</span>
        <span class="fx-badge" id="fxUsdBadge">الدولار: --</span>
      </div>
      <button type="button" class="fx-toggle-btn" onclick="toggleCalcDrawer()">🧮 حاسبة الصرف</button>

      <div class="fx-calc-drawer" id="fxCalcDrawer">
        <div class="quick-chips">
          <button type="button" class="chip" onclick="setQuickAmount(50, 'sar_to_yer')">50 سعودي</button>
          <button type="button" class="chip" onclick="setQuickAmount(100, 'sar_to_yer')">100 سعودي</button>
          <button type="button" class="chip" onclick="setQuickAmount(500, 'sar_to_yer')">500 سعودي</button>
          <button type="button" class="chip" onclick="setQuickAmount(100, 'usd_to_yer')">100 دولار</button>
        </div>
        <div class="calc-grid">
          <input type="number" id="calcInputVal" value="100" min="0" step="any" oninput="computeFx()" placeholder="المبلغ" />
          <select id="calcDirSelect" onchange="computeFx()">
            <option value="sar_to_yer">سعودي ← يمني</option>
            <option value="yer_to_sar">يمني ← سعودي</option>
            <option value="usd_to_yer">دولار ← يمني</option>
            <option value="yer_to_usd">يمني ← دولار</option>
          </select>
        </div>
        <div class="calc-output" id="calcResultDisplay">--</div>
      </div>
    </section>

    <!-- شريط التنقل الأفقي السريع في نفس الصفحة -->
    <nav class="nav-strip" aria-label="أقسام التطبيق">
      <button type="button" class="nav-pill active" data-sec="contact" onclick="showSection('contact')">💬 تواصل واتساب</button>
      <button type="button" class="nav-pill" data-sec="craftsmen" onclick="showSection('craftsmen')">🛠️ الصنايعية</button>
      <button type="button" class="nav-pill" data-sec="travel" onclick="showSection('travel')">🚗 المواصلات</button>
      <button type="button" class="nav-pill" data-sec="market" onclick="showSection('market')">🛒 السوق</button>
      <button type="button" class="nav-pill" data-sec="services" onclick="showSection('services')">💊 الصيدليات والكهرباء</button>
    </nav>

    <!-- 1. قسم التواصل والرسالة السريعة والتثبيت -->
    <section class="section-block active" id="sec-contact">
      <div class="install-strip">
        <div class="install-strip-text">
          <strong id="installHeading">تثبيت التطبيق على الجهاز</strong>
          <span id="installSub">وصول أسرع وأخف على شاشة هاتفك</span>
        </div>
        <button type="button" class="install-mini-btn" id="installActionBtn">تثبيت</button>
      </div>

      <div class="compact-card">
        <div class="compact-right">
          <div class="compact-title-row">
            <span class="compact-name">إدارة أخبار تريم</span>
            <span class="mini-badge">إدارة</span>
          </div>
          <span class="compact-sub">إرسال الأخبار والبلاغات والتنسيق المباشر</span>
        </div>
        <div class="compact-actions">
          <a class="icon-wa" href="https://wa.me/967775035954?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D9%85%D8%B9%D9%83%D9%85%20%D9%85%D9%86%20%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%20%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1%20%D8%AA%D8%B1%D9%8A%D9%85." target="_blank" rel="noopener" title="واتساب">💬</a>
          <a class="icon-call" href="tel:+967775035954" title="اتصال">📞</a>
        </div>
      </div>

      <div class="compact-card">
        <div class="compact-right">
          <div class="compact-title-row">
            <span class="compact-name">قسم الإعلانات والتنسيق</span>
            <span class="mini-badge">إعلانات</span>
          </div>
          <span class="compact-sub">نشر الإعلانات التجارية والخدمات للمدن</span>
        </div>
        <div class="compact-actions">
          <a class="icon-wa" href="https://wa.me/967775035954?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA." target="_blank" rel="noopener" title="واتساب">💬</a>
          <a class="icon-call" href="tel:+967775035954" title="اتصال">📞</a>
        </div>
      </div>

      <form class="inline-form open" onsubmit="sendQuickWhatsApp(event)">
        <strong style="font-size:0.9rem;">رسالة سريعة عبر واتساب</strong>
        <div class="form-row-2">
          <select id="quickDept">
            <option value="967775035954">إدارة أخبار تريم</option>
            <option value="967775035954">قسم الإعلانات</option>
          </select>
          <input type="text" id="quickName" placeholder="الاسم (اختياري)" />
        </div>
        <textarea id="quickMsg" placeholder="اكتب رسالتك هنا لفتحها في واتساب..." required></textarea>
        <button type="submit" class="submit-green-btn">فتح المحادثة في واتساب</button>
      </form>
    </section>

    <!-- 2. قسم الصنايعية -->
    <section class="section-block" id="sec-craftsmen">
      <div class="section-head">
        <h2>🛠️ الصنايعية والطوارئ</h2>
        <button type="button" class="add-pill-btn" onclick="toggleForm('formCraft')">+ أضف رقمك</button>
      </div>

      <form class="inline-form" id="formCraft" onsubmit="submitPublicItem(event, 'craftsmen')">
        <input type="text" id="crName" placeholder="الاسم أو اسم الورشة" required />
        <div class="form-row-2">
          <input type="text" id="crRole" placeholder="المهنة (كهربائي، سباك، تكييف...)" required />
          <select id="crCity">
            <option value="تريم">تريم</option>
            <option value="سيئون">سيئون</option>
            <option value="شبام">شبام</option>
            <option value="القطن">القطن</option>
            <option value="المكلا">المكلا</option>
            <option value="الشحر">الشحر</option>
            <option value="عدن">عدن</option>
            <option value="صنعاء">صنعاء</option>
          </select>
        </div>
        <div class="form-row-2">
          <input type="text" id="crArea" placeholder="المنطقة / الحي (مثال: عيديد)" required />
          <input type="tel" id="crPhone" placeholder="رقم الهاتف (96777...)" required />
        </div>
        <button type="submit" class="submit-green-btn">إرسال للمراجعة</button>
      </form>

      <div id="craftsmenList" style="display:flex; flex-direction:column; gap:8px;"></div>
    </section>

    <!-- 3. قسم المواصلات -->
    <section class="section-block" id="sec-travel">
      <div class="section-head">
        <h2>🚗 المواصلات والرحلات</h2>
        <button type="button" class="add-pill-btn" onclick="toggleForm('formTravel')">+ أعلن عن رحلة</button>
      </div>

      <form class="inline-form" id="formTravel" onsubmit="submitPublicItem(event, 'travel')">
        <input type="text" id="trName" placeholder="اسم السائق" required />
        <div class="form-row-2">
          <select id="trCity">
            <option value="تريم">تريم</option>
            <option value="سيئون">سيئون</option>
            <option value="شبام">شبام</option>
            <option value="القطن">القطن</option>
            <option value="المكلا">المكلا</option>
            <option value="الشحر">الشحر</option>
            <option value="عدن">عدن</option>
            <option value="صنعاء">صنعاء</option>
          </select>
          <input type="text" id="trArea" placeholder="المنطقة / نقطة الانطلاق" required />
        </div>
        <div class="form-row-2">
          <input type="text" id="trRoute" placeholder="الوجهة ووقت الانطلاق (مثال: للمكلا 5 عصراً)" required />
          <input type="tel" id="trPhone" placeholder="رقم التواصل (96777...)" required />
        </div>
        <button type="submit" class="submit-green-btn">إرسال للمراجعة</button>
      </form>

      <div id="travelList" style="display:flex; flex-direction:column; gap:8px;"></div>
    </section>

    <!-- 4. قسم السوق -->
    <section class="section-block" id="sec-market">
      <div class="section-head">
        <h2>🛒 السوق المحلي</h2>
        <button type="button" class="add-pill-btn" onclick="toggleForm('formMarket')">+ أضف إعلان</button>
      </div>

      <form class="inline-form" id="formMarket" onsubmit="submitPublicItem(event, 'market')">
        <input type="text" id="mkTitle" placeholder="اسم السلعة أو الخدمة" required />
        <div class="form-row-2">
          <select id="mkCity">
            <option value="تريم">تريم</option>
            <option value="سيئون">سيئون</option>
            <option value="شبام">شبام</option>
            <option value="القطن">القطن</option>
            <option value="المكلا">المكلا</option>
            <option value="الشحر">الشحر</option>
            <option value="عدن">عدن</option>
            <option value="صنعاء">صنعاء</option>
          </select>
          <input type="text" id="mkArea" placeholder="المنطقة / الحي" required />
        </div>
        <div class="form-row-2">
          <input type="text" id="mkPrice" placeholder="السعر أو التفاصيل المختصرة" required />
          <input type="tel" id="mkPhone" placeholder="رقم الواتساب (96777...)" required />
        </div>
        <button type="submit" class="submit-green-btn">إرسال للمراجعة</button>
      </form>

      <div id="marketList" style="display:flex; flex-direction:column; gap:8px;"></div>
    </section>

    <!-- 5. قسم الصيدليات والكهرباء -->
    <section class="section-block" id="sec-services">
      <div class="section-head">
        <h2>💊 الصيدليات المناوبة</h2>
      </div>
      <div id="pharmaciesList" style="display:flex; flex-direction:column; gap:8px;"></div>

      <div class="section-head" style="margin-top:4px;">
        <h2>⚡ الكهرباء والمياه</h2>
      </div>
      <div id="utilitiesList" style="display:flex; flex-direction:column; gap:8px;"></div>
    </section>
  </main>

  <script type="module">
    let db = null;
    let fs = null;

    try {
      const cfgMod = await import("./firebase-config.js").catch(() => null);
      if (cfgMod && cfgMod.firebaseConfig && cfgMod.firebaseConfig.apiKey) {
        const [{ initializeApp }, firestoreLib] = await Promise.all([
          import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
          import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")
        ]);
        const app = initializeApp(cfgMod.firebaseConfig);
        db = firestoreLib.getFirestore(app);
        fs = firestoreLib;

        const lbl = document.getElementById("cloudStatusLabel");
        if (lbl) lbl.textContent = "متصل بـ Firebase • تحديث مباشر";

        const metaRef = fs.doc(db, "city_hub", "meta");
        fs.onSnapshot(metaRef, (snap) => {
          if (snap.exists()) {
            window.HubStore.applyMetaFromCloud(snap.data());
          }
        }, () => {});

        const itemsCol = fs.collection(db, "city_hub_items");
        fs.onSnapshot(itemsCol, (snap) => {
          const remoteItems = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
          window.HubStore.applyItemsFromCloud(remoteItems);
        }, () => {});
      }
    } catch (_) {}

    window.HubCloud = {
      async saveMeta(meta) {
        if (!db || !fs) return;
        await fs.setDoc(fs.doc(db, "city_hub", "meta"), meta, { merge: true });
      },
      async createItem(item) {
        if (!db || !fs) return null;
        const ref = await fs.addDoc(fs.collection(db, "city_hub_items"), item);
        return ref.id;
      },
      async updateItemStatus(id, status) {
        if (!db || !fs || String(id).startsWith("loc_")) return;
        await fs.updateDoc(fs.doc(db, "city_hub_items", id), { status });
      },
      async removeItem(id) {
        if (!db || !fs || String(id).startsWith("loc_")) return;
        await fs.deleteDoc(fs.doc(db, "city_hub_items", id));
      }
    };
  </script>

  <script>
    const ADMIN_PIN = "1234";
    const STORAGE_KEY = "tarim_hub_v5_state";
    const DEVICE_KEY = "tarim_hub_device_id";
    const ADMIN_PHONE = "967775035954";

    function getDeviceId() {
      let id = localStorage.getItem(DEVICE_KEY);
      if (!id) {
        id = "dev_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now().toString(36);
        localStorage.setItem(DEVICE_KEY, id);
      }
      return id;
    }

    const myDeviceId = getDeviceId();
    let isAdminUnlocked = false;

    const DEFAULT_DATA = {
      selectedCity: "الكل",
      meta: {
        sar: 430,
        usd: 1620,
        breaking: "متابعة أخبار وخدمات تريم وسيئون وشبام والقطن والمكلا والشحر وعدن وصنعاء."
      },
      items: [
        { id: "seed_1", category: "craftsmen", status: "approved", ownerDeviceId: "system", name: "أبو علي للكهرباء", role: "كهربائي", city: "تريم", area: "عيديد", phone: "967775035954" },
        { id: "seed_2", category: "craftsmen", status: "approved", ownerDeviceId: "system", name: "فني التبريد والتكييف", role: "فني تكييف", city: "سيئون", area: "السوق", phone: "967775035954" },
        { id: "seed_3", category: "travel", status: "approved", ownerDeviceId: "system", name: "أبو سالم", role: "تريم ← المكلا • 5:00 عصراً", city: "تريم", area: "النويدرة", phone: "967775035954" },
        { id: "seed_4", category: "market", status: "approved", ownerDeviceId: "system", name: "عسل حضرمي أصلي", role: "متوفر حالياً • تواصل واتساب", city: "تريم", area: "عيديد", phone: "967775035954" },
        { id: "seed_5", category: "pharmacy", status: "approved", ownerDeviceId: "system", name: "صيدلية الشفاء المناوبة", role: "مناوبة ليلية حتى الصباح", city: "تريم", area: "عيديد", phone: "967775035954" },
        { id: "seed_6", category: "utility", status: "approved", ownerDeviceId: "system", name: "برمجة الكهرباء والمياه", role: "متابعة الأحياء والبلاغات الفورية", city: "تريم", area: "عيديد والخليف", phone: "967775035954" }
      ]
    };

    function loadHubState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(DEFAULT_DATA);
        const parsed = JSON.parse(raw);
        return {
          selectedCity: parsed.selectedCity || "الكل",
          meta: { ...DEFAULT_DATA.meta, ...(parsed.meta || {}) },
          items: Array.isArray(parsed.items) && parsed.items.length ? parsed.items : structuredClone(DEFAULT_DATA.items)
        };
      } catch (_) {
        return structuredClone(DEFAULT_DATA);
      }
    }

    let state = loadHubState();

    function saveHubState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (_) {}
    }

    function cleanDigits(p) {
      return String(p || "").replace(/\D/g, "") || ADMIN_PHONE;
    }

    function waUrl(phone, text) {
      return `https://wa.me/${cleanDigits(phone)}?text=${encodeURIComponent(text)}`;
    }

    function esc(s) {
      return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    window.HubStore = {
      applyMetaFromCloud(m) {
        if (!m) return;
        state.meta = {
          sar: Number(m.sar) || state.meta.sar,
          usd: Number(m.usd) || state.meta.usd,
          breaking: m.breaking || state.meta.breaking
        };
        saveHubState();
        renderTopMeta();
        computeFx();
      },
      applyItemsFromCloud(remoteItems) {
        if (!Array.isArray(remoteItems) || !remoteItems.length) return;
        const localOnly = state.items.filter((it) => String(it.id).startsWith("loc_"));
        const remoteIds = new Set(remoteItems.map((r) => r.id));
        const merged = [...remoteItems, ...localOnly.filter((l) => !remoteIds.has(l.id))];
        state.items = merged;
        saveHubState();
        renderAllLists();
      }
    };

    function renderTopMeta() {
      document.getElementById("cityFilterSelect").value = state.selectedCity;
      document.getElementById("breakingNewsText").textContent = state.meta.breaking;
      document.getElementById("fxSarBadge").textContent = `السعودي: ${Number(state.meta.sar).toLocaleString("ar-YE")} ر.ي`;
      document.getElementById("fxUsdBadge").textContent = `الدولار: ${Number(state.meta.usd).toLocaleString("ar-YE")} ر.ي`;
    }

    window.onCityChange = function (city) {
      state.selectedCity = city;
      saveHubState();
      renderAllLists();
    };

    window.showSection = function (secKey) {
      document.querySelectorAll(".nav-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.sec === secKey);
      });
      document.querySelectorAll(".section-block").forEach((sec) => {
        sec.classList.toggle("active", sec.id === "sec-" + secKey);
      });
    };

    window.toggleForm = function (formId) {
      const f = document.getElementById(formId);
      if (f) f.classList.toggle("open");
    };

    // حاسبة الصرف الفورية
    window.toggleCalcDrawer = function () {
      const d = document.getElementById("fxCalcDrawer");
      d.classList.toggle("open");
      if (d.classList.contains("open")) computeFx();
    };

    window.setQuickAmount = function (amount, dir) {
      document.getElementById("calcInputVal").value = amount;
      document.getElementById("calcDirSelect").value = dir;
      computeFx();
    };

    window.computeFx = function () {
      const out = document.getElementById("calcResultDisplay");
      if (!out) return;
      const amt = parseFloat(document.getElementById("calcInputVal")?.value || "0") || 0;
      const dir = document.getElementById("calcDirSelect")?.value || "sar_to_yer";
      const sar = Number(state.meta.sar) || 1;
      const usd = Number(state.meta.usd) || 1;

      if (dir === "sar_to_yer") {
        out.textContent = `${amt.toLocaleString("ar-YE")} سعودي = ${(amt * sar).toLocaleString("ar-YE", { maximumFractionDigits: 2 })} ر.ي`;
      } else if (dir === "yer_to_sar") {
        out.textContent = `${amt.toLocaleString("ar-YE")} ر.ي = ${(amt / sar).toLocaleString("ar-YE", { maximumFractionDigits: 2 })} سعودي`;
      } else if (dir === "usd_to_yer") {
        out.textContent = `${amt.toLocaleString("ar-YE")} دولار = ${(amt * usd).toLocaleString("ar-YE", { maximumFractionDigits: 2 })} ر.ي`;
      } else {
        out.textContent = `${amt.toLocaleString("ar-YE")} ر.ي = ${(amt / usd).toLocaleString("ar-YE", { maximumFractionDigits: 2 })} دولار`;
      }
    };

    // إرسال طلب جديد (حالة pending + معرّف الجهاز)
    window.submitPublicItem = async function (e, category) {
      e.preventDefault();
      let item = null;

      if (category === "craftsmen") {
        item = {
          id: "loc_" + Date.now(),
          category: "craftsmen",
          status: "pending",
          ownerDeviceId: myDeviceId,
          name: document.getElementById("crName").value.trim(),
          role: document.getElementById("crRole").value.trim(),
          city: document.getElementById("crCity").value,
          area: document.getElementById("crArea").value.trim(),
          phone: cleanDigits(document.getElementById("crPhone").value)
        };
      } else if (category === "travel") {
        item = {
          id: "loc_" + Date.now(),
          category: "travel",
          status: "pending",
          ownerDeviceId: myDeviceId,
          name: document.getElementById("trName").value.trim(),
          role: document.getElementById("trRoute").value.trim(),
          city: document.getElementById("trCity").value,
          area: document.getElementById("trArea").value.trim(),
          phone: cleanDigits(document.getElementById("trPhone").value)
        };
      } else if (category === "market") {
        item = {
          id: "loc_" + Date.now(),
          category: "market",
          status: "pending",
          ownerDeviceId: myDeviceId,
          name: document.getElementById("mkTitle").value.trim(),
          role: document.getElementById("mkPrice").value.trim(),
          city: document.getElementById("mkCity").value,
          area: document.getElementById("mkArea").value.trim(),
          phone: cleanDigits(document.getElementById("mkPhone").value)
        };
      }

      if (!item || !item.name) return;

      state.items.unshift(item);
      saveHubState();
      e.target.reset();
      e.target.classList.remove("open");

      const banner = document.getElementById("pendingNotice");
      const ping = document.getElementById("pendingWaPing");
      banner.classList.add("show");
      ping.href = waUrl(ADMIN_PHONE, `طلب جديد بانتظار الموافقة (${item.city} - ${item.area}): ${item.name} - ${item.role} - ${item.phone}`);

      if (window.HubCloud) {
        const cloudId = await window.HubCloud.createItem(item).catch(() => null);
        if (cloudId) {
          item.id = cloudId;
          saveHubState();
        }
      }

      renderAllLists();
    };

    // حذف الإعلان من قِبل صاحبه فقط
    window.deleteOwnerItem = async function (id) {
      const target = state.items.find((x) => x.id === id);
      if (!target || target.ownerDeviceId !== myDeviceId) return;
      state.items = state.items.filter((x) => x.id !== id);
      saveHubState();
      if (window.HubCloud) await window.HubCloud.removeItem(id).catch(() => {});
      renderAllLists();
    };

    function matchesCity(item) {
      return state.selectedCity === "الكل" || item.city === state.selectedCity;
    }

    function buildCardHtml(item, showApproveActions = false) {
      const isOwner = item.ownerDeviceId === myDeviceId;
      const msg = `السلام عليكم (${item.name})، أتواصل معك بخصوص (${item.role}) في ${item.city} - ${item.area} عبر تطبيق أخبار تريم.`;

      let rightButtons = `
        <a class="icon-wa" href="${waUrl(item.phone, msg)}" target="_blank" rel="noopener" title="واتساب">💬</a>
        <a class="icon-call" href="tel:+${cleanDigits(item.phone)}" title="اتصال">📞</a>
      `;

      if (showApproveActions) {
        rightButtons = `
          <button type="button" class="approve-btn" onclick="adminApprove('${esc(item.id)}')">✅ موافقة ونشر</button>
          <button type="button" class="reject-btn" onclick="adminDelete('${esc(item.id)}')">❌ رفض وحذف</button>
        `;
      } else if (isAdminUnlocked) {
        rightButtons += `<button type="button" class="del-owner-btn" onclick="adminDelete('${esc(item.id)}')">حذف 🗑️</button>`;
      } else if (isOwner) {
        rightButtons += `<button type="button" class="del-owner-btn" onclick="deleteOwnerItem('${esc(item.id)}')">حذف 🗑️</button>`;
      }

      const pendingTag = item.status === "pending" && isOwner
        ? `<span class="mini-badge" style="background:#fef3c7; color:#92400e;">بانتظار الموافقة</span>`
        : "";

      return `
        <div class="compact-card">
          <div class="compact-right">
            <div class="compact-title-row">
              <span class="compact-name">${esc(item.name)}</span>
              <span class="mini-badge">${esc(item.role)}</span>
              <span class="city-badge">${esc(item.city)} • ${esc(item.area)}</span>
              ${pendingTag}
            </div>
            <span class="compact-sub">رقم التواصل: ${esc(cleanDigits(item.phone))}</span>
          </div>
          <div class="compact-actions">${rightButtons}</div>
        </div>
      `;
    }

    function renderCategoryList(containerId, category, emptyText) {
      const box = document.getElementById(containerId);
      if (!box) return;
      const rows = state.items.filter((it) => {
        if (it.category !== category || !matchesCity(it)) return false;
        if (it.status === "approved") return true;
        return it.ownerDeviceId === myDeviceId;
      });
      box.innerHTML = rows.length
        ? rows.map((r) => buildCardHtml(r, false)).join("")
        : `<div class="empty-msg">${emptyText}</div>`;
    }

    function renderAllLists() {
      renderCategoryList("craftsmenList", "craftsmen", "لا توجد أرقام صنايعية منشورة لهذه المدينة حالياً.");
      renderCategoryList("travelList", "travel", "لا توجد رحلات معلنة لهذه المدينة حالياً.");
      renderCategoryList("marketList", "market", "لا توجد إعلانات في السوق لهذه المدينة حالياً.");
      renderCategoryList("pharmaciesList", "pharmacy", "لا توجد صيدليات مناوبة مسجلة لهذه المدينة حالياً.");
      renderCategoryList("utilitiesList", "utility", "لا توجد تنبيهات كهرباء أو مياه مسجلة لهذه المدينة حالياً.");
      if (isAdminUnlocked) renderAdminLists();
    }

    // لوحة المسؤول (PIN: 1234)
    window.openAdminGate = function () {
      if (isAdminUnlocked) {
        document.getElementById("adminPanel").classList.add("open");
        renderAdminLists();
        return;
      }
      const pin = prompt("أدخل رمز الدخول الإداري:");
      if (pin === ADMIN_PIN) {
        isAdminUnlocked = true;
        document.getElementById("admSar").value = state.meta.sar;
        document.getElementById("admUsd").value = state.meta.usd;
        document.getElementById("admBreaking").value = state.meta.breaking;
        document.getElementById("adminPanel").classList.add("open");
        renderAdminLists();
        renderAllLists();
      } else if (pin !== null) {
        alert("الرمز السري غير صحيح.");
      }
    };

    window.closeAdminPanel = function () {
      document.getElementById("adminPanel").classList.remove("open");
    };

    function renderAdminLists() {
      const pendBox = document.getElementById("adminPendingList");
      const appBox = document.getElementById("adminApprovedList");
      const pending = state.items.filter((x) => x.status === "pending");
      const approved = state.items.filter((x) => x.status === "approved");

      pendBox.innerHTML = pending.length
        ? pending.map((x) => buildCardHtml(x, true)).join("")
        : `<div class="empty-msg">لا توجد طلبات جديدة بانتظار الموافقة.</div>`;

      appBox.innerHTML = approved.length
        ? approved.map((x) => buildCardHtml(x, false)).join("")
        : `<div class="empty-msg">لا توجد عناصر منشورة.</div>`;
    }

    window.adminApprove = async function (id) {
      const item = state.items.find((x) => x.id === id);
      if (!item) return;
      item.status = "approved";
      saveHubState();
      if (window.HubCloud) await window.HubCloud.updateItemStatus(id, "approved").catch(() => {});
      renderAllLists();
    };

    window.adminDelete = async function (id) {
      state.items = state.items.filter((x) => x.id !== id);
      saveHubState();
      if (window.HubCloud) await window.HubCloud.removeItem(id).catch(() => {});
      renderAllLists();
    };

    window.adminSaveRatesAndNews = async function (e) {
      e.preventDefault();
      state.meta.sar = parseFloat(document.getElementById("admSar").value) || state.meta.sar;
      state.meta.usd = parseFloat(document.getElementById("admUsd").value) || state.meta.usd;
      state.meta.breaking = document.getElementById("admBreaking").value.trim() || state.meta.breaking;
      saveHubState();
      renderTopMeta();
      computeFx();
      if (window.HubCloud) await window.HubCloud.saveMeta(state.meta).catch(() => {});
    };

    window.adminAddUtilityOrPharmacy = async function (e) {
      e.preventDefault();
      const category = document.getElementById("admKind").value;
      const city = document.getElementById("admCity").value;
      const name = document.getElementById("admItemTitle").value.trim();
      const role = document.getElementById("admItemDetail").value.trim();
      const phone = cleanDigits(document.getElementById("admItemPhone").value || ADMIN_PHONE);
      if (!name || !role) return;

      const record = {
        id: "loc_" + Date.now(),
        category,
        status: "approved",
        ownerDeviceId: myDeviceId,
        name,
        role,
        city,
        area: city,
        phone
      };
      state.items.unshift(record);
      saveHubState();
      e.target.reset();
      if (window.HubCloud) {
        const cid = await window.HubCloud.createItem(record).catch(() => null);
        if (cid) {
          record.id = cid;
          saveHubState();
        }
      }
      renderAllLists();
    };

    // الرسالة السريعة للواتساب
    window.sendQuickWhatsApp = function (e) {
      e.preventDefault();
      const phone = cleanDigits(document.getElementById("quickDept").value);
      const name = document.getElementById("quickName").value.trim();
      const msg = document.getElementById("quickMsg").value.trim();
      if (!msg) return;
      const finalText = name ? `الاسم: ${name}\nالرسالة: ${msg}` : msg;
      window.open(waUrl(phone, finalText), "_blank", "noopener");
    };

    // تسجيل Service Worker وتثبيت التطبيق
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }

    let deferredPrompt = null;
    const installActionBtn = document.getElementById("installActionBtn");
    const installHeading = document.getElementById("installHeading");
    const installSub = document.getElementById("installSub");

    if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) {
      installHeading.textContent = "التطبيق مثبّت ويعمل كأيقونة";
      installSub.textContent = "جاهز للاستخدام السريع في أي وقت";
      installActionBtn.textContent = "مثبّت";
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installActionBtn.textContent = "تثبيت";
    });

    installActionBtn.addEventListener("click", async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else {
        alert("لإضافة الأيقونة: افتح قائمة المتصفح واختر «إضافة إلى الشاشة الرئيسية».");
      }
    });

    renderTopMeta();
    computeFx();
    renderAllLists();
  </script>
</body>
</html>

