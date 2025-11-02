// config.js
// تنظیمات کلی برنامه
const CONFIG = {
    // تنظیمات سالن
    SALON_INFO: {
        NAME: "سالن زیبایی عسل",
        APP_NAME: "راسک",
        PHONE_NUMBER: "02188888888",
        ADDRESS: "تهران، خیابان ولیعصر، پلاک ۱۲۳",
        INSTAGRAM: "@asal_beauty_salon",
        WORKING_HOURS: {
            START: "09:00",
            END: "21:00",
            DAYS_OFF: ["جمعه"]
        }
    },
    
    // تنظیمات تلگرام
    TELEGRAM: {
        BOT_TOKEN: '8423581711:AAF6KqkYfSIENzpIUJ1KXYPNvU3r2jPcHCw',
        API_URL: 'https://api.telegram.org/bot',
        WEBHOOK_URL: 'https://yourdomain.com/telegram-bot.php'
    },
    
    // خدمات سالن
    SERVICES: [
        { 
            id: 1,
            name: "کوتاهی حرفه‌ای", 
            price: 150, 
            duration: 45,
            icon: "✂️",
            category: "مو"
        },
        { 
            id: 2,
            name: "رنگ موی تخصصی", 
            price: 250, 
            duration: 120,
            icon: "🎨",
            category: "مو"
        },
        { 
            id: 3,
            name: "اسپا درمانی", 
            price: 300, 
            duration: 90,
            icon: "💆‍♀️",
            category: "مراقبت پوست"
        },
        { 
            id: 4,
            name: "مانیکور", 
            price: 120, 
            duration: 60,
            icon: "💅",
            category: "ناخن"
        },
        { 
            id: 5,
            name: "پدیکور", 
            price: 150, 
            duration: 75,
            icon: "🦶",
            category: "ناخن"
        }
    ],
    
    // تنظیمات نوبت‌دهی
    APPOINTMENT: {
        SLOT_DURATION: 30, // دقیقه
        MAX_DAYS_AHEAD: 30, // حداکثر روزهای قابل رزرو
        BUFFER_TIME: 15, // زمان بین نوبت‌ها
        CONFIRMATION_REQUIRED: true
    },
    
    // تنظیمات رابط کاربری
    UI: {
        DEFAULT_LANGUAGE: "fa",
        RTL: true,
        THEME: {
            PRIMARY: "#8B5CF6",
            SECONDARY: "#F59E0B",
            SUCCESS: "#10B981",
            DANGER: "#EF4444"
        }
    },
    
    // پیام‌ها
    MESSAGES: {
        WELCOME: "به سالن زیبایی عسل خوش آمدید 🌸",
        APPOINTMENT_SUCCESS: "نوبت شما با موفقیت ثبت شد!",
        APPOINTMENT_FAILED: "متاسفانه در رزرو نوبت خطایی رخ داد.",
        NO_SERVICE_SELECTED: "لطفاً یک خدمت انتخاب کنید.",
        NO_TIME_SELECTED: "لطفاً زمان مورد نظر را انتخاب کنید."
    }
};

// جلوگیری از تغییرات تصادفی
Object.freeze(CONFIG);