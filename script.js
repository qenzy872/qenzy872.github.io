(function () {
  "use strict";

  var DICT = {
    ru: {
      doc_title: "Gemini Pro — инструкция | qenzy1337",
      guide_label: "инструкция",
      funpay_label: "Написать продавцу",
      hero_title: "Gemini Pro — активация за 3 шага",
      hero_lead: "Подготовка аккаунта, настройка 2FA-ключа и отправка данных продавцу. Выполняйте шаги строго по порядку.",
      chip1: "3 обязательных шага", chip2: "≈15 минут", chip3: "RU / EN",
      progress_title: "Прогресс", reset: "Сбросить", reset_confirm: "Сбросить весь прогресс?",
      mark: "Отметить шаг выполненным", mark_done: "✓ Шаг выполнен",
      lock_t: "Шаг заблокирован", lock_d: "Сначала выполните предыдущий шаг",
      copied: "Скопировано!", copy_fail: "Не удалось скопировать", fill_first: "Заполните почту, пароль и 2FA-ключ",
      s0_k: "Перед началом", s0_t: "Правила покупки",
      rules_big: "Подписка активирована — услуга оказана.",
      rules_desc: "Это единственный принцип, других гарантий нет: если позже подписка отвалится или аккаунт попадёт под проверки — поддержка не оказывается.",
      r1: "Аккаунты, у которых подписка уже отваливалась, повторно не активируются.",
      r2: "Перед активацией: закройте платёжный профиль, выйдите из семейной группы, убедитесь что нет активной подписки.",
      r3: "Подписка включается автоматически и может триггернуть проверки Google — после включения поддержки нет.",
      r4: "Если капча не прошла — повторите попытку или смените аккаунт.",
      r5: "После активации доступны все модели; вход в Antigravity зависит от аккаунта.",
      danger_title: "После успешной активации НЕ закрывайте платёжный профиль!", danger_desc: "Это может привести к потере подписки.",
      danger_title2: "После успешной активации НЕ закрывайте платёжный профиль!", danger_desc2: "Это может привести к потере подписки.",
      btn_open: "Открыть", btn_copy: "Копировать",
      s1_k: "Шаг 1", s1_t: "Закройте платёжный профиль",
      s1_intro: "Под аккаунтом Google, который будет активироваться, откройте страницу настроек платежей. Зайдите в «Настройки», прокрутите в самый низ, нажмите «Закрыть платёжный профиль» и подтвердите.",
      s2_k: "Шаг 2", s2_t: "2FA-ключ",
      s2_intro: "2FA-ключ — это строка из букв и цифр длиной 16+ символов. Это НЕ шестизначный динамический код.",
      key_label: "Формат примера",
      card_a_t: "Купленный аккаунт",
      card_a_p: "Последний блок в выдаче на FunPay — и есть ваш 2FA-ключ. Используйте его как есть, ничего перенастраивать не нужно.",
      card_a_link: "К шагу 3 →",
      card_b_t: "Свой аккаунт",
      card_b_p: "Удалите старый аутентификатор и настройте новый по инструкции ниже (8 скриншотов).",
      ss1: "Откройте Google Аккаунт → слева «Безопасность» → «Двухэтапная аутентификация».",
      ss2: "Нажмите «Authenticator».",
      ss3: "Если аутентификатор уже привязан — удалите старый (иконка корзины справа). Если нет — пропускайте.",
      ss4: "Нажмите «+ Настроить аутентификатор».",
      ss5: "Когда появится QR-код — нажмите «Не можете отсканировать?». Страница покажет строку ключа.",
      ss6: "Вставьте ключ на 2fa.run и нажмите «Получить код». Скопируйте строку без пробелов (которая показана как секрет) и сохраните — она понадобится на шаге 3.",
      ss7: "Вернитесь в Google → «Далее» → введите 6-значный код с 2fa.run → «Проверить».",
      ss8: "Убедитесь, что 2FA включена: внизу должно быть «Отключить двухэтапную аутентификацию» (не нажимайте!). Если видите кнопку «Включить» — включите.",
      s2_warn: "Обязательно нажмите «Проверить» и убедитесь, что 2FA включена. Иначе при активации будет ошибка «Authenticator not found».",
      s3_k: "Шаг 3", s3_t: "Отправка данных продавцу",
      s3_intro: "Заполните поля и отправьте всё продавцу (qenzy1337) в личные сообщения на FunPay.",
      f1_label: "Почта аккаунта Google *", f1_ph: "account@gmail.com",
      f2_label: "Пароль *", f2_ph: "password",
      f3_label: "2FA-ключ *", f3_hint: "(16+ символов, не 6-значный код)", f3_ph: "JBSWY3DPEHPK3PXP",
      f4_label: "Резервная почта", f4_opt: "(необязательно)", f4_ph: "backup@gmail.com",
      f_mail: "Почта", f_pass: "Пароль", f_2fa: "2FA-ключ", f_aux: "Резервная почта",
      copy_all: "Скопировать всё", to_funpay: "Открыть FunPay ↗",
      status_title: "Не отправляйте повторно!",
      status_desc: "Обычно активация занимает 10–15 минут. Статус и ошибки придут от продавца. Если что-то пошло не так — напишите в ЛС FunPay.",
      tag_noaction: "Ничего не делать", tag_noaction2: "Ничего не делать",
      ig1_t: "Появилась страница «подбор чисел»", ig1_p: "Не нажимайте ни на какие числа — просто ждите результата активации.",
      ig2_t: "«Необычный вход заблокирован»", ig2_p: "Не нажимайте обе кнопки и не меняйте пароль — система обработает автоматически.",
      ts_k: "Troubleshooting", ts_t: "Если активация не прошла",
      ts_intro: "Сверьте ошибку с ответом продавца и действуйте по ситуации:",
      e1t: "Ошибка капчи", e1d: "Просто повторите отправку; не помогло — смените аккаунт. Ключ не сгорает.",
      e2t: "Не удалось подтвердить личность", e2d: "Аккаунт под проверкой Google — попробуйте на следующий день или смените аккаунт.",
      e3t: "Не загрузилась страница оплаты", e3d: "Разовая ошибка загрузки — отправьте ещё раз.",
      e4t: "Риск-контроль платежей", e4d: "Чаще всего была старая подписка — смените аккаунт.",
      e5t: "Ошибка 2FA", e5d: "2FA настроена неверно — перенастройте по шагу 2 и отправьте новый ключ.",
      foot_funpay: "FunPay", foot_top: "Наверх ↑"
    },
    en: {
      doc_title: "Gemini Pro — activation guide | qenzy1337",
      guide_label: "guide",
      funpay_label: "Message the seller",
      hero_title: "Gemini Pro — activation in 3 steps",
      hero_lead: "Account preparation, 2FA key setup and sending the data to the seller. Follow the steps strictly in order.",
      chip1: "3 required steps", chip2: "~15 minutes", chip3: "RU / EN",
      progress_title: "Progress", reset: "Reset", reset_confirm: "Reset all progress?",
      mark: "Mark step as done", mark_done: "✓ Step completed",
      lock_t: "Step locked", lock_d: "Complete the previous step first",
      copied: "Copied!", copy_fail: "Copy failed", fill_first: "Fill in email, password and 2FA key",
      s0_k: "Before you start", s0_t: "Purchase rules",
      rules_big: "Subscription activated — service delivered.",
      rules_desc: "This is the only principle, there are no other guarantees: if the subscription drops later or the account gets flagged — no support is provided.",
      r1: "Accounts that already lost a subscription cannot be activated again.",
      r2: "Before activation: close the payment profile, leave the family group, make sure there is no active subscription.",
      r3: "The subscription is applied automatically and may trigger Google checks — no support after activation.",
      r4: "If the CAPTCHA fails — retry or switch accounts.",
      r5: "All models are available after activation; Antigravity access depends on your account.",
      danger_title: "After successful activation, do NOT close the payment profile!", danger_desc: "It may cause the subscription to be lost.",
      danger_title2: "After successful activation, do NOT close the payment profile!", danger_desc2: "It may cause the subscription to be lost.",
      btn_open: "Open", btn_copy: "Copy",
      s1_k: "Step 1", s1_t: "Close the payment profile",
      s1_intro: "While signed in with the Google account to be activated, open the payments settings page. Go to Settings, scroll to the very bottom, click Close payment profile and confirm.",
      s2_k: "Step 2", s2_t: "2FA key",
      s2_intro: "A 2FA key is an alphanumeric string of 16+ characters. It is NOT a 6-digit dynamic code.",
      key_label: "Example format",
      card_a_t: "Purchased account",
      card_a_p: "The last block in your FunPay delivery is your 2FA key. Use it as is — no re-setup needed.",
      card_a_link: "Go to step 3 →",
      card_b_t: "Your own account",
      card_b_p: "Remove the old authenticator and set up a new one following the guide below (8 screenshots).",
      ss1: "Open Google Account → Security on the left → 2-Step Verification.",
      ss2: "Click Authenticator.",
      ss3: "If an authenticator is already linked — delete the old one (trash icon on the right). Otherwise skip this step.",
      ss4: "Click Set up authenticator.",
      ss5: "When the QR code appears — click Can't scan it? The page will show the key string.",
      ss6: "Paste the key on 2fa.run and click Get code. Copy the space-free string shown as the secret and save it — you'll need it in step 3.",
      ss7: "Go back to Google → Next → enter the 6-digit code from 2fa.run → Verify.",
      ss8: "Make sure 2FA is on: the bottom should show Turn off 2-Step Verification (do not click it!). If you see a Turn on button — turn it on.",
      s2_warn: "Be sure to click Verify and that 2FA is enabled. Otherwise activation will fail with Authenticator not found.",
      s3_k: "Step 3", s3_t: "Send data to the seller",
      s3_intro: "Fill in the fields and send everything to the seller (qenzy1337) via FunPay private messages.",
      f1_label: "Google account email *", f1_ph: "account@gmail.com",
      f2_label: "Password *", f2_ph: "password",
      f3_label: "2FA key *", f3_hint: "(16+ chars, not a 6-digit code)", f3_ph: "JBSWY3DPEHPK3PXP",
      f4_label: "Recovery email", f4_opt: "(optional)", f4_ph: "backup@gmail.com",
      f_mail: "Email", f_pass: "Password", f_2fa: "2FA key", f_aux: "Recovery email",
      copy_all: "Copy everything", to_funpay: "Open FunPay ↗",
      status_title: "Do not submit twice!",
      status_desc: "Activation usually takes 10–15 minutes. Status and errors will come from the seller. If something goes wrong — message the seller on FunPay.",
      tag_noaction: "No action needed", tag_noaction2: "No action needed",
      ig1_t: "Pick-the-numbers page appears", ig1_p: "Do not click any numbers — just wait for the activation result.",
      ig2_t: "Blocked login attempt", ig2_p: "Don't click either button and don't change the password — the system handles it automatically.",
      ts_k: "Troubleshooting", ts_t: "If activation failed",
      ts_intro: "Match the error with the seller's reply and act accordingly:",
      e1t: "CAPTCHA failure", e1d: "Just resubmit; if it fails again — switch accounts. The key is not consumed.",
      e2t: "Couldn't verify it's you", e2d: "Account is under a Google check — try the next day or switch accounts.",
      e3t: "Checkout page failed to load", e3d: "One-off loading issue — submit again.",
      e4t: "Payment risk control", e4d: "Usually caused by an old subscription — switch accounts.",
      e5t: "2FA error", e5d: "2FA is set up incorrectly — redo step 2 and send the new key.",
      foot_funpay: "FunPay", foot_top: "Top ↑"
    }
  };

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var lang = "ru", done = null;
  try { lang = localStorage.getItem("qz_lang") || "ru"; } catch (e) {}
  try { done = JSON.parse(localStorage.getItem("qz_done") || "null"); } catch (e) {}
  if (!done || done.length !== 4) done = [false, false, false, false];
  if (!DICT[lang]) lang = "ru";

  function t(k) {
    var v = DICT[lang] && DICT[lang][k];
    if (v != null) return v;
    return DICT.ru[k] != null ? DICT.ru[k] : k;
  }

  function save() {
    try {
      localStorage.setItem("qz_done", JSON.stringify(done));
      localStorage.setItem("qz_lang", lang);
    } catch (e) {}
  }

  /* toast */
  var toastEl = $("#toast"), toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1800);
  }

  /* copy */
  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast(t("copied")); }
      catch (e) { toast(t("copy_fail")); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(t("copied")); }, fallback);
    } else { fallback(); }
  }

  /* lock masks (создаются один раз) */
  $$("[data-step]").forEach(function (sec) {
    if (sec.classList.contains("ts")) return;
    var mask = document.createElement("div");
    mask.className = "lock-mask";
    mask.innerHTML = '<div class="lock-card"><div class="lock-ic">🔒</div><b data-lt="lock_t"></b><span data-lt="lock_d"></span></div>';
    sec.appendChild(mask);
  });

  function renderProgress() {
    var count = done.filter(Boolean).length;
    $("#progress-text").textContent = count + " / 4";
    $("#pfill").style.width = (count / 4 * 100) + "%";
    $$("[data-mark]").forEach(function (btn) {
      var i = parseInt(btn.getAttribute("data-mark"), 10);
      btn.classList.toggle("done", !!done[i]);
      $(".mark-label", btn).textContent = done[i] ? t("mark_done") : t("mark");
    });
    for (var i = 1; i < 4; i++) {
      var sec = document.querySelector('[data-step="' + i + '"]');
      if (sec) sec.classList.toggle("locked", !done[i - 1]);
    }
    $$("[data-lt]").forEach(function (el) { el.textContent = t(el.getAttribute("data-lt")); });
  }

  function applyLang(l) {
    lang = DICT[l] ? l : "ru";
    document.documentElement.lang = lang;
    document.title = t("doc_title");
    $$("[data-i18n]").forEach(function (el) {
      var v = DICT[lang][el.getAttribute("data-i18n")];
      if (v != null) el.innerHTML = v;
    });
    $$("[data-i18n-ph]").forEach(function (el) {
      var v = DICT[lang][el.getAttribute("data-i18n-ph")];
      if (v != null) el.placeholder = v;
    });
    $$("[data-lang-btn]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang-btn") === lang);
    });
    save();
    renderProgress();
  }

  /* events */
  $$("[data-lang-btn]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang-btn")); });
  });

  $$("[data-mark]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var i = parseInt(btn.getAttribute("data-mark"), 10);
      done[i] = !done[i];
      save();
      renderProgress();
      if (done[i] && i < 3) {
        var next = document.querySelector('[data-step="' + (i + 1) + '"]');
        if (next) setTimeout(function () { next.scrollIntoView({ behavior: "smooth", block: "start" }); }, 200);
      }
    });
  });

  $("#reset-btn").addEventListener("click", function () {
    if (confirm(t("reset_confirm"))) {
      done = [false, false, false, false];
      save();
      renderProgress();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  $$("[data-copy-addr]").forEach(function (b) {
    b.addEventListener("click", function () {
      var code = b.closest(".addr").querySelector("code");
      copyText(code.textContent.trim());
    });
  });

  $$("[data-copy-input]").forEach(function (b) {
    b.addEventListener("click", function () {
      var input = document.getElementById(b.getAttribute("data-copy-input"));
      if (input.value.trim()) copyText(input.value.trim());
    });
  });

  $("#copy-all").addEventListener("click", function () {
    var vals = [
      [t("f_mail"), $("#f-mail").value.trim()],
      [t("f_pass"), $("#f-pass").value.trim()],
      [t("f_2fa"), $("#f-2fa").value.trim()],
      [t("f_aux"), $("#f-aux").value.trim()]
    ].filter(function (p) { return p[1]; });
    if (!vals.length) { toast(t("fill_first")); return; }
    copyText(vals.map(function (p) { return p[0] + ": " + p[1]; }).join("\n"));
  });

  /* lightbox */
  var lb = $("#lightbox"), lbImg = $("#lb-img");
  $$(".shot-card img").forEach(function (img) {
    img.addEventListener("click", function () {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
    });
  });
  function lbClose() { if (lb.close) lb.close(); else lb.removeAttribute("open"); }
  $("#lb-close").addEventListener("click", lbClose);
  lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });

  applyLang(lang);
})();
