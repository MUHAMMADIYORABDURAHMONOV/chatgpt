/* ==========================================================================
   CHATGPT WEB - Vanilla JavaScript Application
   Backend API integration is optional via state.settings.backendUrl (no API keys in frontend).
   ========================================================================== */

const STORAGE_KEY = "chatgpt_web_state_v1";

const I18N = {
  uz: {
    newChat: "Yangi chat",
    searchChats: "Chatlarni qidirish",
    savedChats: "Saqlangan chatlar",
    exploreGpts: "GPTlarni ko‘rish",
    archivedChats: "Arxivlangan chatlar",
    pinnedChats: "Pinlangan chatlar",
    todayChats: "Bugungi suhbatlar",
    previousChats: "Oldingi suhbatlar",
    settings: "Sozlamalar",
    help: "Yordam",
    darkMode: "Tungi rejim",
    lightMode: "Kunduzgi rejim",
    login: "Kirish",
    register: "Ro‘yxatdan o‘tish",
    logout: "Chiqish",
    demoBanner: "Demo rejim: Backend API ulanmagan. Javoblar mahalliy demo tizim va localStorage orqali ishlaydi.",
    clearSearch: "Tozalash",
    renameChat: "Nomini o‘zgartirish",
    pinChat: "Pin qilish",
    unpinChat: "Pinni olish",
    archiveChat: "Arxivlash",
    unarchiveChat: "Arxivdan chiqarish",
    deleteChat: "O‘chirish",
    placeholder: "Xabar yozing...",
    disclaimer: "CHATGPT WEB demo interfeysi. Haqiqiy AI javoblari uchun backend API ulanishi mumkin.",
    thinking: "Javob tayyorlanmoqda...",
    copy: "Nusxalash",
    copied: "Nusxalandi!",
    regenerate: "Qayta yaratish",
    edit: "Tahrirlash",
    saveEdit: "Saqlash",
    cancel: "Bekor qilish",
    deleteMsg: "O‘chirish",
    helpful: "Foydali",
    notHelpful: "Foydasiz",
    userRole: "Siz",
    assistantRole: "CHATGPT WEB",
    emptyPromptErr: "Iltimos, xabar matnini kiriting yoki fayl biriktiring.",
    chatRenamed: "Chat nomi yangilandi.",
    chatArchived: "Chat arxivlandi.",
    chatDeleted: "Chat o‘chirildi.",
    chatPinned: "Chat pinlandi.",
    loginSuccess: "Tizimga muvaffaqiyatli kirdingiz!",
    registerSuccess: "Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi!",
    profileUpdated: "Profil ma’lumotlari yangilandi.",
    settingsSaved: "Sozlamalar saqlandi.",
    micDemoMsg: "Mikrofon demo rejimi: Ovozli kiritish simulyatsiyasi faollashdi.",
    searchPlaceholder: "Chat nomi yoki xabar matni bo‘yicha qidiring...",
    noSearchResults: "Hech qanday mos chat yoki xabar topilmadi."
  },
  en: {
    newChat: "New Chat",
    searchChats: "Search Chats",
    savedChats: "Saved Chats",
    exploreGpts: "Explore GPTs",
    archivedChats: "Archived Chats",
    pinnedChats: "Pinned Chats",
    todayChats: "Today",
    previousChats: "Previous Chats",
    settings: "Settings",
    help: "Help",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    login: "Log in",
    register: "Sign up",
    logout: "Log out",
    demoBanner: "Demo mode: Backend API not connected. Responses run via local demo engine and localStorage.",
    clearSearch: "Clear",
    renameChat: "Rename",
    pinChat: "Pin",
    unpinChat: "Unpin",
    archiveChat: "Archive",
    unarchiveChat: "Unarchive",
    deleteChat: "Delete",
    placeholder: "Message CHATGPT WEB...",
    disclaimer: "CHATGPT WEB demo interface. Connect a backend API for live AI responses.",
    thinking: "Generating response...",
    copy: "Copy",
    copied: "Copied!",
    regenerate: "Regenerate",
    edit: "Edit",
    saveEdit: "Save",
    cancel: "Cancel",
    deleteMsg: "Delete",
    helpful: "Helpful",
    notHelpful: "Not helpful",
    userRole: "You",
    assistantRole: "CHATGPT WEB",
    emptyPromptErr: "Please enter a message or attach a file.",
    chatRenamed: "Chat title updated.",
    chatArchived: "Chat archived.",
    chatDeleted: "Chat deleted.",
    chatPinned: "Chat pinned.",
    loginSuccess: "Logged in successfully!",
    registerSuccess: "Account created successfully!",
    profileUpdated: "Profile updated.",
    settingsSaved: "Settings saved.",
    micDemoMsg: "Microphone demo mode: Voice input simulation triggered.",
    searchPlaceholder: "Search by chat title or message text...",
    noSearchResults: "No matching chats or messages found."
  },
  ru: {
    newChat: "Новый чат",
    searchChats: "Поиск чатов",
    savedChats: "Сохранённые чаты",
    exploreGpts: "Обзор GPT",
    archivedChats: "Архив чатов",
    pinnedChats: "Закреплённые",
    todayChats: "Сегодня",
    previousChats: "Ранее",
    settings: "Настройки",
    help: "Помощь",
    darkMode: "Тёмная тема",
    lightMode: "Светлая тема",
    login: "Войти",
    register: "Регистрация",
    logout: "Выйти",
    demoBanner: "Демо-режим: Backend API не подключён. Ответы работают через локальный демо-движок и localStorage.",
    clearSearch: "Очистить",
    renameChat: "Переименовать",
    pinChat: "Закрепить",
    unpinChat: "Открепить",
    archiveChat: "В архив",
    unarchiveChat: "Из архива",
    deleteChat: "Удалить",
    placeholder: "Введите сообщение...",
    disclaimer: "Демо-интерфейс CHATGPT WEB. Для реальных ответов ИИ можно подключить backend API.",
    thinking: "Генерация ответа...",
    copy: "Копировать",
    copied: "Скопировано!",
    regenerate: "Повторить",
    edit: "Изменить",
    saveEdit: "Сохранить",
    cancel: "Отмена",
    deleteMsg: "Удалить",
    helpful: "Полезно",
    notHelpful: "Не полезно",
    userRole: "Вы",
    assistantRole: "CHATGPT WEB",
    emptyPromptErr: "Введите сообщение или прикрепите файл.",
    chatRenamed: "Название чата обновлено.",
    chatArchived: "Чат перемещён в архив.",
    chatDeleted: "Чат удалён.",
    chatPinned: "Чат закреплён.",
    loginSuccess: "Вы успешно вошли в аккаунт!",
    registerSuccess: "Регистрация прошла успешно!",
    profileUpdated: "Профиль обновлён.",
    settingsSaved: "Настройки сохранены.",
    micDemoMsg: "Демо-режим микрофона: имитация голосового ввода.",
    searchPlaceholder: "Поиск по названию чата или тексту сообщения...",
    noSearchResults: "Совпадающие чаты или сообщения не найдены."
  }
};

function createDefaultAvatar(initials = "CW") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
    <rect width="96" height="96" rx="48" fill="#10a37f"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="34" font-weight="bold">${initials}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function generate32DemoChats() {
  const topics = [
    ["JavaScript Async/Await tushuntirish", "Async/Await va Promise o‘rtasidagi farqni tushuntir.", "Async/Await Promise ustiga qurilgan sintaktik shakar bo‘lib, asinxron kodni ketma-ket o‘qilishini osonlashtiradi."],
    ["Responsive CSS Grid vs Flexbox", "Qachon CSS Grid va qachon Flexbox ishlatgan ma’qul?", "Bir o‘lchamli tartib uchun Flexbox, ikki o‘lchamli murakkab sxemalar uchun CSS Grid tavsiya etiladi."],
    ["Python FastAPI loyiha tuzilmasi", "FastAPI uchun toza papka strukturasini bering.", "app/, routers/, models/, schemas/, services/ va core/ papkalariga bo‘lish eng qulay usuldir."],
    ["SQL JOIN turlari misollar bilan", "INNER JOIN va LEFT JOIN farqini ko‘rsating.", "INNER JOIN faqat mos keluvchi yozuvlarni qaytaradi, LEFT JOIN esa chap jadvaldagi barcha satrlarni saqlaydi."],
    ["UI/UX minimalist dizayn tamoyillari", "Minimalistik interfeysda bo‘shliq (whitespace) qanday ishlaydi?", "To‘g‘ri tanlangan bo‘shliq foydalanuvchi diqqatini asosiy harakatlarga qaratadi va ko‘zni charchatmaydi."],
    ["Git branch va merge strategiyasi", "Git Flow va Trunk-Based Development farqi nimada?", "Kichik va tezkor relizlar uchun Trunk-Based, katta versiyali loyihalar uchun Git Flow mos keladi."],
    ["REST API xavfsizligi asoslari", "REST API ni himoyalashda nimalarga e’tibor berish kerak?", "HTTPS, rate limiting, JWT/session tekshiruvi, CORS sozlamalari va input validatsiyasi majburiydir."],
    ["TypeScript interfeys va type farqi", "Interface va type alias qachon farq qiladi?", "Interface kengaytirish (declaration merging) uchun qulay, type esa union va utility tiplar uchun kuchli."],
    ["Docker Compose mikroservislar", "Node.js va PostgreSQL uchun docker-compose.yml namunasi.", "Services bo‘limida web va db servislarini tarmoq (network) va volume bilan bog‘lang."],
    ["Samarali vaqt boshqaruvi rejasi", "Kunlik ish unumdorligini oshirish uchun 3 qadam.", "Eng muhim 3 vazifani tanlang, Pomodoro bloklarida ishlang va bildirishnomalarni cheklang."],
    ["HTML5 semantik teglar", "Nega <main>, <article> va <nav> ishlatish muhim?", "Semantik teglar SEO, ekran o‘quvchilar (accessibility) va kodni o‘qishni sezilarli yaxshilaydi."],
    ["LocalStorage va IndexedDB farqi", "Katta hajmdagi ma’lumotlarni brauzerda qayerga saqlash kerak?", "Kichik sozlamalar uchun localStorage, katta strukturalangan ma’lumotlar uchun IndexedDB ishlatiladi."],
    ["Linux terminal foydali buyruqlar", "Log fayllarni tez qidirish uchun buyruqlar.", "grep -rn 'ERROR' /var/log va tail -f app.log eng ko‘p ishlatiladigan buyruqlardir."],
    ["React useEffect xatolarining oldini olish", "Cheksiz render siklini qanday to‘xtatish mumkin?", "Dependency massivini aniq ko‘rsating va obyekt/massivlarni useMemo/useCallback bilan barqarorlashtiring."],
    ["Ma’lumotlar bazasi indekslash", "B-Tree indeks qachon tezlashuv beradi?", "WHERE, JOIN va ORDER BY da ko‘p ishlatiladigan ustunlarga indeks qo‘yish o‘qishni tezlashtiradi."],
    ["JWT token xavfsiz saqlash", "Frontendda tokenlarni xavfsiz boshqarish usullari.", "HttpOnly cookie va qisqa muddatli access token + refresh rotation xavfsizroq yondashuvdir."],
    ["Figma komponent va variantlar", "Dizayn tizimida tugmalar variantini qanday tuzish kerak?", "State (default, hover, active, disabled) va Size variantlarini Auto Layout bilan yarating."],
    ["O‘zbek tilida matn tahrirlash", "Rasmiy xat uslubini ravon va aniq qilish.", "Kirish, asosiy mazmun va yakuniy xulosani qisqa hamda aniq paragraflarga ajrating."],
    ["WebSocket real-time chat arxitekturasi", "Real vaqt chatda xabar yetkazilishini kafolatlash.", "Har bir xabarga unikal ID bering, ack tasdiqini qaytaring va qayta ulanish (reconnect) logikasini yozing."],
    ["Kiberxavfsizlik: XSS va CSRF", "XSS hujumidan qanday himoyalanish kerak?", "Foydalanuvchi matnini HTML sifatida emas, textContent orqali chiqaring va CSP o‘rnating."],
    ["Agile va Scrum sprint rejalash", "2 haftalik sprintni muvaffaqiyatli yakunlash sirlari.", "Sprint maqsadini aniq belgilang va vazifalarni kichik, o‘lchanadigan bo‘laklarga bo‘ling."],
    ["Node.js event loop mexanizmi", "Non-blocking I/O qanday ishlaydi?", "Event loop og‘ir sinxron hisob-kitoblarsiz tarmoq va fayl operatsiyalarini asinxron boshqaradi."],
    ["CSS o‘zgaruvchilari (Custom Properties)", "Dark mode uchun CSS o‘zgaruvchilaridan foydalanish.", ":root va [data-theme='dark'] ostida rang tokenlarini belgilab, bir zumda mavzu almashtiring."],
    ["API testlash uchun Postman/curl", "POST so‘rovni curl orqali yuborish misoli.", "curl -X POST http://localhost:3000/api/chat -H 'Content-Type: application/json' -d '{\"prompt\":\"Salom\"}'"],
    ["Mahsulot g‘oyasini validatsiya qilish", "MVP ni tez va arzon tekshirish usullari.", "Avval asosiy muammoni hal qiluvchi minimal funksiyani chiqarib, foydalanuvchi fikrini yig‘ing."],
    ["Clean Code tamoyillari", "Funksiya va o‘zgaruvchilarni to‘g‘ri nomlash.", "Nomlar nima qilishini aniq aytsin, qisqa funksiyalar bitta aniq vazifani bajarsin."],
    ["SEO asoslari: meta teglar", "Sahifani qidiruv tizimlariga moslashtirish.", "Aniq <title>, mazmunli meta description va to‘g‘ri sarlavha iyerarxiyasidan foydalaning."],
    ["JSON va YAML formatlari farqi", "Konfiguratsiya fayllarida qaysi biri qulay?", "YAML izohlarni qo‘llab-quvvatlaydi va o‘qishga oson, JSON esa API almashinuvida standartdir."],
    ["Kod review (Code Review) checklist", "Pull Request tekshiruvida nimalarga qarash kerak?", "Mantiqiy xatolar, edge case’lar, xavfsizlik, performans va kodning o‘qilishi tekshiriladi."],
    ["Karyera: Junior’dan Senior’gacha", "Full-Stack dasturchi o‘sish yo‘l xaritasi.", "Arxitektura, tizim dizayni, test yozish, debugging va jamoada ishlash ko‘nikmalarini rivojlantiring."],
    ["Samarali prompt yozish qoidalari", "AI ga aniq va foydali natija olish uchun prompt.", "Rol, kontekst, aniq vazifa va kutilgan formatni (jadval, ro‘yxat, kod) ko‘rsating."],
    ["Brauzer keshlash (HTTP Cache)", "Cache-Control sarlavhalari qanday ishlaydi?", "Statik resurslar uchun max-age va ETag/Last-Modified orqali ortiqcha yuklamani kamaytiring."]
  ];

  const now = Date.now();
  return topics.map(([title, userMsg, aiMsg], idx) => {
    const isToday = idx < 6;
    const timestamp = now - idx * 3600 * 1000 * (isToday ? 1 : 28);
    return {
      id: "chat_" + (idx + 1),
      title,
      createdAt: timestamp,
      updatedAt: timestamp,
      isToday,
      pinned: idx === 0 || idx === 1,
      archived: false,
      saved: idx < 4,
      messages: [
        {
          id: `msg_${idx + 1}_u`,
          role: "user",
          text: userMsg,
          time: new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          attachments: [],
          feedback: null
        },
        {
          id: `msg_${idx + 1}_a`,
          role: "assistant",
          text: aiMsg,
          time: new Date(timestamp + 2000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          attachments: [],
          feedback: idx === 0 ? "up" : null
        }
      ]
    };
  });
}

function getDefaultState() {
  return {
    lang: "uz",
    theme: "light",
    model: "gpt-demo-pro",
    sidebarCollapsed: false,
    showDemoBanner: true,
    activeFilter: "all", // all | saved | archived
    activeChatId: "chat_1",
    chats: generate32DemoChats(),
    currentUser: null,
    registeredUsers: [],
    profile: {
      firstName: "Aziz",
      lastName: "Karimov",
      username: "aziz_dev",
      email: "aziz.demo@example.com",
      avatar: createDefaultAvatar("AK")
    },
    settings: {
      general: "Standard workspace behavior enabled.",
      personalization: "Concise, structured, and helpful answers.",
      notifications: true,
      dataControls: true,
      security2FA: false,
      backendUrl: "" // Optional backend proxy URL (no API keys in frontend)
    }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const def = getDefaultState();
    return {
      ...def,
      ...parsed,
      chats: Array.isArray(parsed.chats) && parsed.chats.length ? parsed.chats : def.chats,
      profile: { ...def.profile, ...(parsed.profile || {}) },
      settings: { ...def.settings, ...(parsed.settings || {}) }
    };
  } catch (err) {
    console.error("Failed to load state:", err);
    return getDefaultState();
  }
}

let state = loadState();
let draftAttachments = [];
let editingMessageId = null;
let isGenerating = false;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    showToast("localStorage saqlashda xatolik: xotira to‘lgan bo‘lishi mumkin.");
  }
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/* ==========================================================================
   Theme, Language, Auth & Profile
   ========================================================================== */

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");
  if (state.theme === "dark") {
    iconEl.textContent = "☀";
    labelEl.textContent = t("lightMode");
  } else {
    iconEl.textContent = "☾";
    labelEl.textContent = t("darkMode");
  }
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.getElementById("language-select").value = state.lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key === "darkMode") {
      el.textContent = state.theme === "dark" ? t("lightMode") : t("darkMode");
    } else {
      el.textContent = t(key);
    }
  });

  document.getElementById("prompt-textarea").placeholder = t("placeholder");
  document.getElementById("search-input").placeholder = t("searchPlaceholder");
  renderSidebarChats();
  renderActiveChatHeader();
  renderMessages();
}

function renderAuthAndProfile() {
  const guestBox = document.getElementById("auth-guest-actions");
  const userBox = document.getElementById("auth-user-actions");
  const fullName = `${state.profile.firstName} ${state.profile.lastName}`.trim() || "User";
  const handle = state.profile.username.startsWith("@") ? state.profile.username : `@${state.profile.username}`;

  document.getElementById("sidebar-profile-avatar").src = state.profile.avatar || createDefaultAvatar("CW");
  document.getElementById("sidebar-profile-name").textContent = fullName;
  document.getElementById("sidebar-profile-username").textContent = handle;

  document.getElementById("topbar-profile-avatar").src = state.profile.avatar || createDefaultAvatar("CW");
  document.getElementById("topbar-profile-name").textContent = state.profile.firstName || "User";

  if (state.currentUser) {
    guestBox.classList.add("hidden");
    userBox.classList.remove("hidden");
  } else {
    guestBox.classList.remove("hidden");
    userBox.classList.add("hidden");
  }
}

/* ==========================================================================
   Chats, History, Pin, Archive, Delete, Rename & Search
   ========================================================================== */

function getActiveChat() {
  let chat = state.chats.find((c) => c.id === state.activeChatId);
  if (!chat) {
    chat = state.chats.find((c) => !c.archived) || state.chats[0];
    if (chat) state.activeChatId = chat.id;
  }
  return chat || null;
}

function createNewChat(initialTitle = null) {
  const id = "chat_" + Date.now();
  const now = Date.now();
  const newChat = {
    id,
    title: initialTitle || t("newChat"),
    createdAt: now,
    updatedAt: now,
    isToday: true,
    pinned: false,
    archived: false,
    saved: false,
    messages: []
  };
  state.chats.unshift(newChat);
  state.activeChatId = id;
  state.activeFilter = "all";
  editingMessageId = null;
  saveState();
  renderAll();
  return newChat;
}

function renderSidebarChats() {
  const pinnedList = document.getElementById("pinned-chats-list");
  const todayList = document.getElementById("today-chats-list");
  const prevList = document.getElementById("previous-chats-list");

  pinnedList.innerHTML = "";
  todayList.innerHTML = "";
  prevList.innerHTML = "";

  let filtered = state.chats.slice();
  if (state.activeFilter === "saved") {
    filtered = filtered.filter((c) => c.saved && !c.archived);
  } else if (state.activeFilter === "archived") {
    filtered = filtered.filter((c) => c.archived);
  } else {
    filtered = filtered.filter((c) => !c.archived);
  }

  const pinnedChats = filtered.filter((c) => c.pinned);
  const nonPinned = filtered.filter((c) => !c.pinned);
  const todayChats = nonPinned.filter((c) => c.isToday);
  const prevChats = nonPinned.filter((c) => !c.isToday);

  const buildItem = (chat) => {
    const li = document.createElement("li");
    li.className = "chat-list-item" + (chat.id === state.activeChatId ? " active" : "");

    const mainDiv = document.createElement("div");
    mainDiv.className = "chat-item-main";
    const lastMsg = chat.messages.length ? chat.messages[chat.messages.length - 1].text : "";
    mainDiv.innerHTML = `
      <div class="chat-item-title">${escapeHtml(chat.title)}</div>
      <div class="chat-item-preview">${escapeHtml(lastMsg || "...")}</div>
    `;
    mainDiv.addEventListener("click", () => {
      state.activeChatId = chat.id;
      editingMessageId = null;
      saveState();
      renderAll();
      closeMobileSidebar();
    });

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "chat-item-actions";

    const pinBtn = document.createElement("button");
    pinBtn.className = "mini-icon-btn";
    pinBtn.type = "button";
    pinBtn.title = chat.pinned ? t("unpinChat") : t("pinChat");
    pinBtn.textContent = chat.pinned ? "📌" : "📍";
    pinBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      chat.pinned = !chat.pinned;
      saveState();
      renderAll();
      showToast(t("chatPinned"));
    });

    const archBtn = document.createElement("button");
    archBtn.className = "mini-icon-btn";
    archBtn.type = "button";
    archBtn.title = chat.archived ? t("unarchiveChat") : t("archiveChat");
    archBtn.textContent = chat.archived ? "📤" : "📥";
    archBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      chat.archived = !chat.archived;
      saveState();
      renderAll();
      showToast(t("chatArchived"));
    });

    const delBtn = document.createElement("button");
    delBtn.className = "mini-icon-btn danger";
    delBtn.type = "button";
    delBtn.title = t("deleteChat");
    delBtn.textContent = "🗑";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteChatById(chat.id);
    });

    actionsDiv.append(pinBtn, archBtn, delBtn);
    li.append(mainDiv, actionsDiv);
    return li;
  };

  pinnedChats.forEach((c) => pinnedList.appendChild(buildItem(c)));
  todayChats.forEach((c) => todayList.appendChild(buildItem(c)));
  prevChats.forEach((c) => prevList.appendChild(buildItem(c)));
}

function deleteChatById(chatId) {
  state.chats = state.chats.filter((c) => c.id !== chatId);
  if (state.activeChatId === chatId) {
    state.activeChatId = state.chats.length ? state.chats[0].id : null;
  }
  if (!state.chats.length) {
    createNewChat();
    return;
  }
  saveState();
  renderAll();
  showToast(t("chatDeleted"));
}

function renderActiveChatHeader() {
  const chat = getActiveChat();
  const titleEl = document.getElementById("active-chat-title");
  const badgesEl = document.getElementById("active-chat-badges");
  const pinBtn = document.getElementById("pin-active-chat-btn");
  const archBtn = document.getElementById("archive-active-chat-btn");

  if (!chat) {
    titleEl.textContent = t("newChat");
    badgesEl.innerHTML = "";
    return;
  }

  titleEl.textContent = chat.title;
  const badges = [];
  if (chat.pinned) badges.push(`<span class="badge-tag">📌 ${escapeHtml(t("pinChat"))}</span>`);
  if (chat.archived) badges.push(`<span class="badge-tag">📥 ${escapeHtml(t("archivedChats"))}</span>`);
  if (chat.saved) badges.push(`<span class="badge-tag">★ ${escapeHtml(t("savedChats"))}</span>`);
  badgesEl.innerHTML = badges.join("");

  pinBtn.textContent = chat.pinned ? t("unpinChat") : t("pinChat");
  archBtn.textContent = chat.archived ? t("unarchiveChat") : t("archiveChat");
}

function performSearch(query) {
  const resultsEl = document.getElementById("search-results");
  const q = query.trim().toLowerCase();
  resultsEl.innerHTML = "";

  if (!q) return;

  const matches = [];
  state.chats.forEach((chat) => {
    const titleHit = chat.title.toLowerCase().includes(q);
    const msgHit = chat.messages.find((m) => m.text.toLowerCase().includes(q));
    if (titleHit || msgHit) {
      matches.push({
        chat,
        snippet: msgHit ? msgHit.text : chat.messages[0]?.text || ""
      });
    }
  });

  if (!matches.length) {
    resultsEl.innerHTML = `<div class="search-result-item">${escapeHtml(t("noSearchResults"))}</div>`;
    return;
  }

  matches.slice(0, 25).forEach(({ chat, snippet }) => {
    const div = document.createElement("div");
    div.className = "search-result-item";
    div.innerHTML = `
      <strong>${escapeHtml(chat.title)}</strong>
      <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(snippet.slice(0, 110))}</span>
    `;
    div.addEventListener("click", () => {
      state.activeChatId = chat.id;
      chat.archived = false;
      saveState();
      renderAll();
      document.getElementById("search-panel").classList.add("hidden");
    });
    resultsEl.appendChild(div);
  });
}

/* ==========================================================================
   Messages, AI Demo / Optional Backend API, Edit, Copy, Feedback
   ========================================================================== */

function renderMessages() {
  const container = document.getElementById("messages-container");
  container.innerHTML = "";
  const chat = getActiveChat();
  if (!chat) return;

  chat.messages.forEach((msg) => {
    const row = document.createElement("div");
    row.className = `message-row ${msg.role}`;

    const avatar = document.createElement("div");
    avatar.className = "msg-avatar";
    avatar.textContent = msg.role === "user" ? (state.profile.firstName?.[0] || "U").toUpperCase() : "AI";

    const col = document.createElement("div");
    col.className = "msg-content-col";

    const metaTop = document.createElement("div");
    metaTop.className = "msg-meta-top";
    metaTop.innerHTML = `
      <span class="msg-role-label">${escapeHtml(msg.role === "user" ? t("userRole") : t("assistantRole"))}</span>
      <span class="msg-time">${escapeHtml(msg.time || "")}</span>
    `;

    col.appendChild(metaTop);

    if (editingMessageId === msg.id) {
      const editBox = document.createElement("div");
      editBox.className = "msg-edit-box";
      const ta = document.createElement("textarea");
      ta.className = "msg-edit-textarea";
      ta.value = msg.text;

      const btns = document.createElement("div");
      btns.style.display = "flex";
      btns.style.gap = "6px";

      const saveBtn = document.createElement("button");
      saveBtn.className = "solid-green-btn";
      saveBtn.type = "button";
      saveBtn.textContent = t("saveEdit");
      saveBtn.addEventListener("click", () => {
        const updated = ta.value.trim();
        if (!updated) return;
        msg.text = updated;
        editingMessageId = null;
        saveState();
        renderAll();
      });

      const cancelBtn = document.createElement("button");
      cancelBtn.className = "ghost-btn";
      cancelBtn.type = "button";
      cancelBtn.textContent = t("cancel");
      cancelBtn.addEventListener("click", () => {
        editingMessageId = null;
        renderMessages();
      });

      btns.append(saveBtn, cancelBtn);
      editBox.append(ta, btns);
      col.appendChild(editBox);
    } else {
      const textDiv = document.createElement("div");
      textDiv.className = "msg-text";
      textDiv.textContent = msg.text;
      col.appendChild(textDiv);
    }

    if (msg.attachments && msg.attachments.length) {
      const attWrap = document.createElement("div");
      attWrap.className = "msg-attachments";
      msg.attachments.forEach((att) => {
        if (att.type === "image" && att.dataUrl) {
          const img = document.createElement("img");
          img.className = "msg-img-preview";
          img.src = att.dataUrl;
          img.alt = att.name;
          attWrap.appendChild(img);
        } else {
          const chip = document.createElement("span");
          chip.className = "msg-file-chip";
          chip.textContent = `📄 ${att.name}`;
          attWrap.appendChild(chip);
        }
      });
      col.appendChild(attWrap);
    }

    const actionsBar = document.createElement("div");
    actionsBar.className = "msg-actions-bar";

    const copyBtn = document.createElement("button");
    copyBtn.className = "msg-action-btn";
    copyBtn.type = "button";
    copyBtn.textContent = t("copy");
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(msg.text).catch(() => {});
      showToast(t("copied"));
    });
    actionsBar.appendChild(copyBtn);

    if (msg.role === "user") {
      const editBtn = document.createElement("button");
      editBtn.className = "msg-action-btn";
      editBtn.type = "button";
      editBtn.textContent = t("edit");
      editBtn.addEventListener("click", () => {
        editingMessageId = msg.id;
        renderMessages();
      });
      actionsBar.appendChild(editBtn);
    } else {
      const regenBtn = document.createElement("button");
      regenBtn.className = "msg-action-btn";
      regenBtn.type = "button";
      regenBtn.textContent = t("regenerate");
      regenBtn.addEventListener("click", () => regenerateAssistantMessage(chat, msg));

      const upBtn = document.createElement("button");
      upBtn.className = "msg-action-btn" + (msg.feedback === "up" ? " active-feedback" : "");
      upBtn.type = "button";
      upBtn.textContent = `👍 ${t("helpful")}`;
      upBtn.addEventListener("click", () => {
        msg.feedback = msg.feedback === "up" ? null : "up";
        saveState();
        renderMessages();
      });

      const downBtn = document.createElement("button");
      downBtn.className = "msg-action-btn" + (msg.feedback === "down" ? " active-feedback" : "");
      downBtn.type = "button";
      downBtn.textContent = `👎 ${t("notHelpful")}`;
      downBtn.addEventListener("click", () => {
        msg.feedback = msg.feedback === "down" ? null : "down";
        saveState();
        renderMessages();
      });

      actionsBar.append(regenBtn, upBtn, downBtn);
    }

    const delMsgBtn = document.createElement("button");
    delMsgBtn.className = "msg-action-btn";
    delMsgBtn.type = "button";
    delMsgBtn.textContent = t("deleteMsg");
    delMsgBtn.addEventListener("click", () => {
      chat.messages = chat.messages.filter((m) => m.id !== msg.id);
      saveState();
      renderAll();
    });
    actionsBar.appendChild(delMsgBtn);

    col.appendChild(actionsBar);
    row.append(avatar, col);
    container.appendChild(row);
  });

  if (isGenerating) {
    const loader = document.createElement("div");
    loader.className = "loading-indicator";
    loader.innerHTML = `<span class="dot-pulse"></span><span>${escapeHtml(t("thinking"))}</span>`;
    container.appendChild(loader);
  }

  container.scrollTop = container.scrollHeight;
}

async function fetchAIResponse(promptText, modelName, attachments) {
  // Optional backend proxy integration (API keys must stay on backend, never in frontend)
  const backendUrl = (state.settings.backendUrl || "").trim();
  if (backendUrl) {
    try {
      const res = await fetch(backendUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptText,
          model: modelName,
          lang: state.lang,
          hasAttachments: attachments.length > 0
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.reply === "string" && data.reply.trim()) {
          return data.reply.trim();
        }
      }
    } catch (err) {
      console.warn("Backend request failed, falling back to demo response:", err);
    }
  }

  await new Promise((r) => setTimeout(r, 550));
  const attNote = attachments.length
    ? ` (${attachments.map((a) => a.name).join(", ")} fayllari qabul qilindi)`
    : "";

  if (state.lang === "en") {
    return `[Demo Mode - ${modelName}] Regarding "${promptText}"${attNote}: Here is a structured response from CHATGPT WEB. Connect a backend endpoint in Settings to use live AI models.`;
  }
  if (state.lang === "ru") {
    return `[Демо-режим - ${modelName}] По запросу "${promptText}"${attNote}: сформирован структурированный ответ CHATGPT WEB. Подключите backend API в настройках для живых ответов ИИ.`;
  }
  return `[Demo rejim - ${modelName}] "${promptText}"${attNote} bo‘yicha tayyorlangan javob: CHATGPT WEB mahalliy demo tizimi orqali javob berdi. Haqiqiy AI model ulash uchun Sozlamalar bo‘limida backend manzilini ko‘rsating.`;
}

async function handleSendPrompt(e) {
  e.preventDefault();
  if (isGenerating) return;

  const textarea = document.getElementById("prompt-textarea");
  const text = textarea.value.trim();

  if (!text && !draftAttachments.length) {
    showToast(t("emptyPromptErr"));
    return;
  }

  const chat = getActiveChat() || createNewChat();
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  // Auto-generate chat title if still default
  if (!chat.messages.length && (chat.title === "Yangi chat" || chat.title === "New Chat" || chat.title === "Новый чат")) {
    const base = text || draftAttachments[0]?.name || t("newChat");
    chat.title = base.slice(0, 38) + (base.length > 38 ? "..." : "");
  }

  const userMsg = {
    id: "msg_" + Date.now() + "_u",
    role: "user",
    text: text || `Attached ${draftAttachments.length} file(s)`,
    time: nowStr,
    attachments: draftAttachments.map((a) => ({ ...a })),
    feedback: null
  };

  chat.messages.push(userMsg);
  chat.updatedAt = Date.now();
  chat.isToday = true;

  textarea.value = "";
  textarea.style.height = "auto";
  const usedAttachments = [...draftAttachments];
  draftAttachments = [];
  renderDraftAttachments();

  isGenerating = true;
  saveState();
  renderAll();

  const replyText = await fetchAIResponse(userMsg.text, state.model, usedAttachments);
  isGenerating = false;

  const aiMsg = {
    id: "msg_" + Date.now() + "_a",
    role: "assistant",
    text: replyText,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    attachments: [],
    feedback: null
  };

  chat.messages.push(aiMsg);
  chat.updatedAt = Date.now();
  saveState();
  renderAll();
}

async function regenerateAssistantMessage(chat, assistantMsg) {
  if (isGenerating) return;
  const idx = chat.messages.findIndex((m) => m.id === assistantMsg.id);
  let prevUserText = chat.title;
  for (let i = idx - 1; i >= 0; i--) {
    if (chat.messages[i].role === "user") {
      prevUserText = chat.messages[i].text;
      break;
    }
  }

  isGenerating = true;
  renderMessages();
  const newReply = await fetchAIResponse(prevUserText, state.model, []);
  isGenerating = false;

  assistantMsg.text = newReply;
  assistantMsg.time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  saveState();
  renderMessages();
}

/* ==========================================================================
   File & Image Upload Preview
   ========================================================================== */

function renderDraftAttachments() {
  const wrap = document.getElementById("attachments-preview");
  wrap.innerHTML = "";
  if (!draftAttachments.length) {
    wrap.classList.add("hidden");
    return;
  }
  wrap.classList.remove("hidden");

  draftAttachments.forEach((att, index) => {
    const card = document.createElement("div");
    card.className = "draft-attach-card";

    if (att.type === "image" && att.dataUrl) {
      const thumb = document.createElement("img");
      thumb.className = "draft-attach-thumb";
      thumb.src = att.dataUrl;
      thumb.alt = att.name;
      card.appendChild(thumb);
    }

    const nameSpan = document.createElement("span");
    nameSpan.textContent = `${att.name} (${Math.max(1, Math.round(att.size / 1024))} KB)`;

    const removeBtn = document.createElement("button");
    removeBtn.className = "mini-icon-btn danger";
    removeBtn.type = "button";
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => {
      draftAttachments.splice(index, 1);
      renderDraftAttachments();
    });

    card.append(nameSpan, removeBtn);
    wrap.appendChild(card);
  });
}

function handleFilesSelected(files, forceImage = false) {
  Array.from(files).forEach((file) => {
    const isImg = forceImage || /\.(jpg|jpeg|png)$/i.test(file.name);
    if (isImg) {
      const reader = new FileReader();
      reader.onload = () => {
        draftAttachments.push({
          name: file.name,
          size: file.size,
          type: "image",
          dataUrl: reader.result
        });
        renderDraftAttachments();
      };
      reader.readAsDataURL(file);
    } else {
      draftAttachments.push({
        name: file.name,
        size: file.size,
        type: "file",
        dataUrl: null
      });
      renderDraftAttachments();
    }
  });
}

/* ==========================================================================
   Modals: Auth (Register / Login), Profile, Settings, Help, GPTs
   ========================================================================== */

function openModal(title, contentBuilder) {
  document.getElementById("modal-title").textContent = title;
  const body = document.getElementById("modal-body");
  body.innerHTML = "";
  contentBuilder(body);
  document.getElementById("modal-backdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
}

function openRegisterModal() {
  openModal(t("register"), (body) => {
    body.innerHTML = `
      <form id="register-form" style="display:flex;flex-direction:column;gap:10px;">
        <div class="form-group">
          <label class="form-label">Ism / First Name</label>
          <input id="reg-first" class="form-input" type="text" required />
        </div>
        <div class="form-group">
          <label class="form-label">Familiya / Last Name</label>
          <input id="reg-last" class="form-input" type="text" required />
        </div>
        <div class="form-group">
          <label class="form-label">Username</label>
          <input id="reg-user" class="form-input" type="text" required />
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input id="reg-email" class="form-input" type="email" required />
        </div>
        <div class="form-group">
          <label class="form-label">Parol / Password</label>
          <input id="reg-pass" class="form-input" type="password" minlength="6" required />
        </div>
        <div class="form-group">
          <label class="form-label">Parolni tasdiqlash / Confirm Password</label>
          <input id="reg-pass2" class="form-input" type="password" minlength="6" required />
        </div>
        <div id="reg-error" class="form-error"></div>
        <button class="solid-green-btn" type="submit">${escapeHtml(t("register"))}</button>
      </form>
    `;

    body.querySelector("#register-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const firstName = body.querySelector("#reg-first").value.trim();
      const lastName = body.querySelector("#reg-last").value.trim();
      const username = body.querySelector("#reg-user").value.trim().replace(/^@/, "");
      const email = body.querySelector("#reg-email").value.trim();
      const pass = body.querySelector("#reg-pass").value;
      const pass2 = body.querySelector("#reg-pass2").value;
      const errEl = body.querySelector("#reg-error");

      if (pass !== pass2) {
        errEl.textContent = "Parollar mos kelmadi / Passwords do not match.";
        return;
      }

      const initials = ((firstName[0] || "") + (lastName[0] || "")).toUpperCase() || "CW";
      const newUser = { firstName, lastName, username, email, pass };
      state.registeredUsers.push(newUser);
      state.currentUser = email;
      state.profile = {
        ...state.profile,
        firstName,
        lastName,
        username,
        email,
        avatar: createDefaultAvatar(initials)
      };
      saveState();
      renderAuthAndProfile();
      renderMessages();
      closeModal();
      showToast(t("registerSuccess"));
    });
  });
}

function openLoginModal() {
  openModal(t("login"), (body) => {
    body.innerHTML = `
      <form id="login-form" style="display:flex;flex-direction:column;gap:10px;">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input id="login-email" class="form-input" type="email" required />
        </div>
        <div class="form-group">
          <label class="form-label">Parol / Password</label>
          <input id="login-pass" class="form-input" type="password" required />
        </div>
        <div id="login-error" class="form-error"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <button id="forgot-pass-btn" type="button" class="ghost-btn" style="padding:4px 6px;font-size:0.78rem;">Parolni unutdingizmi? (Demo)</button>
          <button class="solid-green-btn" type="submit">${escapeHtml(t("login"))}</button>
        </div>
      </form>
    `;

    body.querySelector("#forgot-pass-btn").addEventListener("click", () => {
      showToast("Demo: Parolni tiklash havolasi emailga yuborildi (simulyatsiya).");
    });

    body.querySelector("#login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = body.querySelector("#login-email").value.trim();
      const pass = body.querySelector("#login-pass").value;
      const errEl = body.querySelector("#login-error");

      if (!email || pass.length < 4) {
        errEl.textContent = "Email va kamida 4 belgili parol kiriting.";
        return;
      }

      const found = state.registeredUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (found) {
        state.profile = {
          ...state.profile,
          firstName: found.firstName,
          lastName: found.lastName,
          username: found.username,
          email: found.email
        };
      } else {
        state.profile.email = email;
      }

      state.currentUser = email;
      saveState();
      renderAuthAndProfile();
      renderMessages();
      closeModal();
      showToast(t("loginSuccess"));
    });
  });
}

function openProfileModal() {
  openModal(state.lang === "ru" ? "Профиль" : state.lang === "en" ? "Profile" : "Profil", (body) => {
    body.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;">
        <img id="prof-preview-img" src="${escapeHtml(state.profile.avatar)}" class="avatar-img" style="width:56px;height:56px;" alt="Avatar" />
        <div>
          <label class="small-btn" style="cursor:pointer;display:inline-block;">
            Rasmni almashtirish / Change Avatar
            <input id="prof-avatar-input" type="file" accept="image/*" class="hidden" />
          </label>
        </div>
      </div>
      <form id="profile-edit-form" style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
        <div class="form-group">
          <label class="form-label">Ism / First Name</label>
          <input id="prof-first" class="form-input" type="text" value="${escapeHtml(state.profile.firstName)}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Familiya / Last Name</label>
          <input id="prof-last" class="form-input" type="text" value="${escapeHtml(state.profile.lastName)}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Username</label>
          <input id="prof-user" class="form-input" type="text" value="${escapeHtml(state.profile.username)}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input id="prof-email" class="form-input" type="email" value="${escapeHtml(state.profile.email)}" required />
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px;">
          <button id="prof-logout-btn" type="button" class="ghost-btn danger-text">${escapeHtml(t("logout"))}</button>
          <button type="submit" class="solid-green-btn">${escapeHtml(t("saveEdit"))}</button>
        </div>
      </form>
    `;

    let tempAvatar = state.profile.avatar;
    body.querySelector("#prof-avatar-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        tempAvatar = reader.result;
        body.querySelector("#prof-preview-img").src = tempAvatar;
      };
      reader.readAsDataURL(file);
    });

    body.querySelector("#prof-logout-btn").addEventListener("click", () => {
      state.currentUser = null;
      saveState();
      renderAuthAndProfile();
      closeModal();
      showToast(t("logout"));
    });

    body.querySelector("#profile-edit-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.profile = {
        firstName: body.querySelector("#prof-first").value.trim(),
        lastName: body.querySelector("#prof-last").value.trim(),
        username: body.querySelector("#prof-user").value.trim().replace(/^@/, ""),
        email: body.querySelector("#prof-email").value.trim(),
        avatar: tempAvatar
      };
      saveState();
      renderAuthAndProfile();
      renderMessages();
      closeModal();
      showToast(t("profileUpdated"));
    });
  });
}

function openSettingsModal(initialTab = "general") {
  const tabs = [
    ["general", "General"],
    ["personalization", "Personalization"],
    ["notifications", "Notifications"],
    ["data", "Data Controls"],
    ["security", "Security (Demo)"],
    ["language", "Language"],
    ["theme", "Theme"]
  ];

  openModal(t("settings"), (body) => {
    const tabBar = document.createElement("div");
    tabBar.className = "settings-tabs";
    const pane = document.createElement("div");
    pane.style.display = "flex";
    pane.style.flexDirection = "column";
    pane.style.gap = "10px";

    const renderTab = (tabKey) => {
      tabBar.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("active", b.dataset.tab === tabKey);
      });

      if (tabKey === "general") {
        pane.innerHTML = `
          <div class="form-group">
            <label class="form-label">Backend API Endpoint URL (Optional — API kaliti frontendda yozilmaydi)</label>
            <input id="set-backend-url" class="form-input" type="url" placeholder="https://your-backend.example.com/api/chat" value="${escapeHtml(state.settings.backendUrl)}" />
          </div>
          <div class="code-snippet-box">// Node.js / Express backend proxy example (server-side only):
// app.post("/api/chat", async (req, res) => {
//   const r = await fetch("https://api.openai.com/v1/responses", {
//     method: "POST",
//     headers: {
//       "Authorization": "Bearer " + process.env.OPENAI_API_KEY,
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({ model: "gpt-4o-mini", input: req.body.prompt })
//   });
//   res.json(await r.json());
// });</div>
          <button id="save-backend-btn" class="solid-green-btn" type="button">${escapeHtml(t("saveEdit"))}</button>
        `;
        pane.querySelector("#save-backend-btn").addEventListener("click", () => {
          state.settings.backendUrl = pane.querySelector("#set-backend-url").value.trim();
          saveState();
          showToast(t("settingsSaved"));
        });
      } else if (tabKey === "personalization") {
        pane.innerHTML = `
          <div class="form-group">
            <label class="form-label">Custom Instructions (Demo)</label>
            <input id="set-pers" class="form-input" type="text" value="${escapeHtml(state.settings.personalization)}" />
          </div>
          <button id="save-pers-btn" class="solid-green-btn" type="button">${escapeHtml(t("saveEdit"))}</button>
        `;
        pane.querySelector("#save-pers-btn").addEventListener("click", () => {
          state.settings.personalization = pane.querySelector("#set-pers").value.trim();
          saveState();
          showToast(t("settingsSaved"));
        });
      } else if (tabKey === "notifications") {
        pane.innerHTML = `
          <label style="display:flex;align-items:center;gap:8px;">
            <input id="set-notif" type="checkbox" ${state.settings.notifications ? "checked" : ""} />
            <span>Enable desktop / toast notifications</span>
          </label>
          <button id="save-notif-btn" class="solid-green-btn" type="button">${escapeHtml(t("saveEdit"))}</button>
        `;
        pane.querySelector("#save-notif-btn").addEventListener("click", () => {
          state.settings.notifications = pane.querySelector("#set-notif").checked;
          saveState();
          showToast(t("settingsSaved"));
        });
      } else if (tabKey === "data") {
        pane.innerHTML = `
          <p style="font-size:0.84rem;color:var(--text-secondary);">Chats and profile data are stored locally in your browser (localStorage).</p>
          <button id="reset-demo-data-btn" class="ghost-btn danger-text" type="button">Reset 32 Demo Chats</button>
        `;
        pane.querySelector("#reset-demo-data-btn").addEventListener("click", () => {
          state.chats = generate32DemoChats();
          state.activeChatId = state.chats[0].id;
          saveState();
          renderAll();
          showToast(t("settingsSaved"));
        });
      } else if (tabKey === "security") {
        pane.innerHTML = `
          <label style="display:flex;align-items:center;gap:8px;">
            <input id="set-2fa" type="checkbox" ${state.settings.security2FA ? "checked" : ""} />
            <span>Two-Factor Authentication Demo</span>
          </label>
          <button id="save-sec-btn" class="solid-green-btn" type="button">${escapeHtml(t("saveEdit"))}</button>
        `;
        pane.querySelector("#save-sec-btn").addEventListener("click", () => {
          state.settings.security2FA = pane.querySelector("#set-2fa").checked;
          saveState();
          showToast(t("settingsSaved"));
        });
      } else if (tabKey === "language") {
        pane.innerHTML = `
          <select id="set-lang-select" class="form-select">
            <option value="uz" ${state.lang === "uz" ? "selected" : ""}>O‘zbek tili (UZ)</option>
            <option value="en" ${state.lang === "en" ? "selected" : ""}>English (EN)</option>
            <option value="ru" ${state.lang === "ru" ? "selected" : ""}>Русский (RU)</option>
          </select>
        `;
        pane.querySelector("#set-lang-select").addEventListener("change", (e) => {
          state.lang = e.target.value;
          saveState();
          applyLanguage();
          showToast(t("settingsSaved"));
        });
      } else if (tabKey === "theme") {
        pane.innerHTML = `
          <div style="display:flex;gap:8px;">
            <button id="set-light-btn" class="ghost-btn" type="button">Light Mode</button>
            <button id="set-dark-btn" class="solid-green-btn" type="button">Dark Mode</button>
          </div>
        `;
        pane.querySelector("#set-light-btn").addEventListener("click", () => {
          state.theme = "light";
          saveState();
          applyTheme();
          showToast(t("settingsSaved"));
        });
        pane.querySelector("#set-dark-btn").addEventListener("click", () => {
          state.theme = "dark";
          saveState();
          applyTheme();
          showToast(t("settingsSaved"));
        });
      }
    };

    tabs.forEach(([key, label]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "settings-tab-btn";
      btn.dataset.tab = key;
      btn.textContent = label;
      btn.addEventListener("click", () => renderTab(key));
      tabBar.appendChild(btn);
    });

    body.append(tabBar, pane);
    renderTab(initialTab);
  });
}

function openGptsModal() {
  openModal(t("exploreGpts"), (body) => {
    const gpts = [
      ["Code Architect GPT", "Clean code, system architecture & debugging assistant."],
      ["UI/UX Designer GPT", "Minimalist layouts, spacing, color contrast & UX flows."],
      ["Uzbek & Multilingual Tutor", "Translations and explanations in UZ, EN, and RU."]
    ];
    gpts.forEach(([name, desc]) => {
      const card = document.createElement("div");
      card.className = "search-result-item";
      card.innerHTML = `<strong>${escapeHtml(name)}</strong><span style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(desc)}</span>`;
      card.addEventListener("click", () => {
        createNewChat(name);
        closeModal();
        showToast(`${name} — ${t("newChat")}`);
      });
      body.appendChild(card);
    });
  });
}

function openHelpModal() {
  openModal(t("help"), (body) => {
    body.innerHTML = `
      <p style="font-size:0.88rem;"><strong>CHATGPT WEB</strong> — Frontend demo interfeysi.</p>
      <ul style="padding-left:18px;font-size:0.84rem;display:flex;flex-direction:column;gap:6px;">
        <li>32 ta tayyor demo suhbat localStorage da saqlanadi.</li>
        <li>Rasm (JPG/PNG) va hujjat (PDF/TXT/DOC/DOCX) biriktirish mumkin.</li>
        <li>O‘zbek (UZ), English (EN) va Русский (RU) tillari hamda Light/Dark rejim ishlaydi.</li>
        <li>Haqiqiy AI javoblari uchun backend server orqali API ulang.</li>
      </ul>
    `;
  });
}

/* ==========================================================================
   Sidebar Mobile & Desktop Controls
   ========================================================================== */

function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("mobile-open");
  document.getElementById("sidebar-backdrop").classList.remove("visible");
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  if (window.innerWidth <= 768) {
    sidebar.classList.toggle("mobile-open");
    backdrop.classList.toggle("visible", sidebar.classList.contains("mobile-open"));
  } else {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    sidebar.classList.toggle("collapsed", state.sidebarCollapsed);
    saveState();
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderAll() {
  renderAuthAndProfile();
  renderSidebarChats();
  renderActiveChatHeader();
  renderMessages();
}

/* ==========================================================================
   Event Listeners Initialization
   ========================================================================== */

function initEvents() {
  // Sidebar & navigation
  document.getElementById("sidebar-toggle-btn").addEventListener("click", toggleSidebar);
  document.getElementById("mobile-menu-btn").addEventListener("click", toggleSidebar);
  document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

  document.getElementById("brand-home-btn").addEventListener("click", () => {
    state.activeFilter = "all";
    saveState();
    renderAll();
  });

  document.getElementById("new-chat-btn").addEventListener("click", () => {
    createNewChat();
    closeMobileSidebar();
  });

  document.getElementById("topbar-new-chat-btn").addEventListener("click", () => {
    createNewChat();
  });

  document.getElementById("nav-saved-btn").addEventListener("click", () => {
    state.activeFilter = state.activeFilter === "saved" ? "all" : "saved";
    renderSidebarChats();
    showToast(t("savedChats"));
  });

  document.getElementById("nav-archived-btn").addEventListener("click", () => {
    state.activeFilter = state.activeFilter === "archived" ? "all" : "archived";
    renderSidebarChats();
    showToast(t("archivedChats"));
  });

  document.getElementById("nav-gpts-btn").addEventListener("click", openGptsModal);
  document.getElementById("settings-open-btn").addEventListener("click", () => openSettingsModal("general"));
  document.getElementById("help-open-btn").addEventListener("click", openHelpModal);

  // Search panel
  const searchPanel = document.getElementById("search-panel");
  const searchInput = document.getElementById("search-input");

  document.getElementById("search-chats-btn").addEventListener("click", () => {
    searchPanel.classList.toggle("hidden");
    if (!searchPanel.classList.contains("hidden")) {
      searchInput.focus();
      closeMobileSidebar();
    }
  });

  searchInput.addEventListener("input", (e) => performSearch(e.target.value));
  document.getElementById("clear-search-btn").addEventListener("click", () => {
    searchInput.value = "";
    performSearch("");
  });
  document.getElementById("close-search-btn").addEventListener("click", () => {
    searchPanel.classList.add("hidden");
  });

  // Topbar controls
  document.getElementById("model-select").addEventListener("change", (e) => {
    state.model = e.target.value;
    saveState();
    showToast(`Model: ${e.target.options[e.target.selectedIndex].text}`);
  });

  document.getElementById("language-select").addEventListener("change", (e) => {
    state.lang = e.target.value;
    saveState();
    applyLanguage();
  });

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  document.getElementById("dismiss-banner-btn").addEventListener("click", () => {
    state.showDemoBanner = false;
    document.getElementById("demo-banner").classList.add("hidden");
    saveState();
  });

  // Auth & Profile
  document.getElementById("open-register-btn").addEventListener("click", openRegisterModal);
  document.getElementById("open-login-btn").addEventListener("click", openLoginModal);
  document.getElementById("profile-open-btn").addEventListener("click", openProfileModal);
  document.getElementById("topbar-profile-btn").addEventListener("click", openProfileModal);
  document.getElementById("topbar-logout-btn").addEventListener("click", () => {
    state.currentUser = null;
    saveState();
    renderAuthAndProfile();
    showToast(t("logout"));
  });

  // Active chat actions
  document.getElementById("rename-active-chat-btn").addEventListener("click", () => {
    const chat = getActiveChat();
    if (!chat) return;
    const nextTitle = prompt(t("renameChat"), chat.title);
    if (nextTitle && nextTitle.trim()) {
      chat.title = nextTitle.trim();
      saveState();
      renderAll();
      showToast(t("chatRenamed"));
    }
  });

  document.getElementById("pin-active-chat-btn").addEventListener("click", () => {
    const chat = getActiveChat();
    if (!chat) return;
    chat.pinned = !chat.pinned;
    saveState();
    renderAll();
    showToast(t("chatPinned"));
  });

  document.getElementById("archive-active-chat-btn").addEventListener("click", () => {
    const chat = getActiveChat();
    if (!chat) return;
    chat.archived = !chat.archived;
    saveState();
    renderAll();
    showToast(t("chatArchived"));
  });

  document.getElementById("delete-active-chat-btn").addEventListener("click", () => {
    const chat = getActiveChat();
    if (!chat) return;
    deleteChatById(chat.id);
  });

  // Composer & attachments
  const textarea = document.getElementById("prompt-textarea");
  textarea.addEventListener("input", () => {
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 160) + "px";
  });

  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      document.getElementById("composer-form").dispatchEvent(new Event("submit"));
    }
  });

  document.getElementById("composer-form").addEventListener("submit", handleSendPrompt);

  const imgInput = document.getElementById("image-file-input");
  const docInput = document.getElementById("doc-file-input");

  document.getElementById("attach-image-btn").addEventListener("click", () => imgInput.click());
  document.getElementById("attach-file-btn").addEventListener("click", () => docInput.click());

  imgInput.addEventListener("change", (e) => {
    handleFilesSelected(e.target.files, true);
    imgInput.value = "";
  });

  docInput.addEventListener("change", (e) => {
    handleFilesSelected(e.target.files, false);
    docInput.value = "";
  });

  document.getElementById("mic-demo-btn").addEventListener("click", () => {
    showToast(t("micDemoMsg"));
  });

  // Modal close
  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("model-select").value = state.model;
  if (state.sidebarCollapsed && window.innerWidth > 768) {
    document.getElementById("sidebar").classList.add("collapsed");
  }
  if (!state.showDemoBanner) {
    document.getElementById("demo-banner").classList.add("hidden");
  }
  applyTheme();
  applyLanguage();
  initEvents();
  renderAll();
});
