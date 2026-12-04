/**
 * Налаштування збереження робіт учнів (Google Диск / Таблиці або Firebase),
 * параметрів античіту для Zoom та PIN-коду панелі вчителя.
 */

window.GOSHA_CONFIG = {
    // Ідентифікатор контрольної роботи (змінюйте для нових контрольних, щоб очистити старий журнал)
    TEST_ID: "gosha-math6-proportsii-v1",

    // Параметри м'якого античіту для Zoom:
    SHORT_SWITCH_GRACE_SECONDS: 8,
    ZOOM_PAUSE_MAX_SECONDS: 45,

    // 1. GOOGLE ДИСК + GOOGLE ТАБЛИЦЯ (рекомендовано):
    // Вставте сюди URL веб-додатку Google Apps Script (https://script.google.com/macros/s/.../exec)
    APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyv_BB9Hh5FtJiayoZFCfpwIV5Jj0UHwD42CId0iQRpOjJYaNMoOtFJwal7IxzmdukQ/exec",

    // 2. АБО FIREBASE FIRESTORE (необов'язково, якщо використовуєте Google Диск вище):
    FIREBASE_CONFIG: {
        apiKey: "",
        authDomain: "",
        projectId: "",
        storageBucket: "",
        messagingSenderId: "",
        appId: ""
    },

    // PIN-код за замовчуванням для доступу до teacher.html: 2026
    TEACHER_PIN_HASH: "5ed5758d"
};
