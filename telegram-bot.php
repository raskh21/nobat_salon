<?php
define('BOT_TOKEN', '8423581711:AAF6KqkYfSIENzpIUJ1KXYPNvU3r2jPcHCw'); // توکن ربات خود را اینجا قرار دهید

// دریافت آپدیت‌ها
 $content = file_get_contents("php://input");
 $update = json_decode($content, true);

if (!$update) {
    exit;
}

// پردازش پیام‌ها
if (isset($update['message'])) {
    $message = $update['message'];
    $chat_id = $message['chat']['id'];
    $text = $message['text'];
    
    // منوی اصلی
    $keyboard = [
        [['📅 رزرو نوبت', '👤 پروفایل من']],
        [['📋 نوبت‌های من', '👥 کارکنان']],
        [['💳 پرداخت', '⚙️ تنظیمات']]
    ];
    
    $reply_markup = json_encode([
        'keyboard' => $keyboard,
        'resize_keyboard' => true,
        'one_time_keyboard' => false
    ]);
    
    switch ($text) {
        case '/start':
            $welcome_text = "به راسک - سیستم رزرو آنلاین سالن زیبایی عسل خوش آمدید! 🌟\n\n";
            $welcome_text .= "لطفاً یکی از گزینه‌های زیر را انتخاب کنید:";
            sendMessage($chat_id, $welcome_text, $reply_markup);
            break;
            
        case '📅 رزرو نوبت':
            $webapp_url = "https://yourdomain.com/rasekh/index.html?action=book";
            sendWebApp($chat_id, "رزرو نوبت جدید", $webapp_url);
            break;
            
        case '👤 پروفایل من':
            $webapp_url = "https://yourdomain.com/rasekh/index.html?action=profile";
            sendWebApp($chat_id, "پروفایل کاربری", $webapp_url);
            break;
            
        case '📋 نوبت‌های من':
            $webapp_url = "https://yourdomain.com/rasekh/index.html?action=appointments";
            sendWebApp($chat_id, "نوبت‌های من", $webapp_url);
            break;
            
        case '👥 کارکنان':
            $webapp_url = "https://yourdomain.com/rasekh/index.html?action=employees";
            sendWebApp($chat_id, "کارکنان سالن", $webapp_url);
            break;
            
        case '💳 پرداخت':
            $webapp_url = "https://yourdomain.com/rasekh/index.html?action=payment";
            sendWebApp($chat_id, "پرداخت آنلاین", $webapp_url);
            break;
            
        default:
            sendMessage($chat_id, "لطفاً از منوی اصلی استفاده کنید.", $reply_markup);
            break;
    }
}

// پردازش داده‌های وب اپ
if (isset($update['web_app_data'])) {
    $data = json_decode($update['web_app_data']['data'], true);
    $chat_id = $update['message']['chat']['id'];
    
    switch ($data['action']) {
        case 'book':
            // پردازش رزرو نوبت
            $booking_data = $data['data'];
            
            // ذخیره در دیتابیس
            saveBooking($chat_id, $booking_data);
            
            // ارسال تایید
            $confirm_text = "✅ نوبت شما با موفقیت ثبت شد!\n\n";
            $confirm_text .= "📅 تاریخ: " . $booking_data['date'] . "\n";
            $confirm_text .= "⏰ ساعت: " . $booking_data['time'] . "\n";
            $confirm_text .= "💇 خدمت: " . $booking_data['service'] . "\n";
            $confirm_text .= "👤 سرویس‌دهنده: " . $booking_data['employee'] . "\n";
            $confirm_text .= "🔢 کد رهگیری: #" . $booking_data['tracking_code'];
            
            sendMessage($chat_id, $confirm_text);
            break;
            
        case 'payment':
            // پردازش پرداخت
            $payment_data = $data['data'];
            
            // ایجاد لینک پرداخت
            $payment_url = createPaymentLink($chat_id, $payment_data);
            
            sendMessage($chat_id, "💳 برای پرداخت روی لینک زیر کلیک کنید:\n" . $payment_url);
            break;
    }
}

// توابع کمکی
function sendMessage($chat_id, $text, $reply_markup = null) {
    $url = "https://api.telegram.org/bot" . BOT_TOKEN . "/sendMessage";
    
    $data = [
        'chat_id' => $chat_id,
        'text' => $text,
        'parse_mode' => 'HTML'
    ];
    
    if ($reply_markup) {
        $data['reply_markup'] = $reply_markup;
    }
    
    file_get_contents($url . "?" . http_build_query($data));
}

function sendWebApp($chat_id, $text, $url) {
    $keyboard = [
        [['text' => $text, 'web_app' => ['url' => $url]]]
    ];
    
    $reply_markup = json_encode([
        'keyboard' => $keyboard,
        'resize_keyboard' => true,
        'one_time_keyboard' => true
    ]);
    
    sendMessage($chat_id, $text, $reply_markup);
}

function saveBooking($chat_id, $data) {
    // اینجا باید کد ذخیره نوبت در دیتابیس را قرار دهید
    // برای مثال:
    $tracking_code = 'RB' . time();
    $data['tracking_code'] = $tracking_code;
    
    // ذخیره در دیتابیس (کد نمونه)
    // $db->query("INSERT INTO appointments (chat_id, service, employee, date, time, tracking_code) VALUES (?, ?, ?, ?, ?, ?)", 
    //     [$chat_id, $data['service'], $data['employee'], $data['date'], $data['time'], $tracking_code]);
    
    return $tracking_code;
}

function createPaymentLink($chat_id, $data) {
    // اینجا باید کد ایجاد لینک پرداخت را قرار دهید
    // برای مثال:
    $invoice_id = uniqid();
    return "https://yourdomain.com/payment.php?invoice_id=" . $invoice_id;
}
?>