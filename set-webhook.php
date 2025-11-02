<?php
define('BOT_TOKEN', '8423581711:AAF6KqkYfSIENzpIUJ1KXYPNvU3r2jPcHCw');
 $webhook_url = 'https://yourdomain.com/telegram-bot.php';

 $url = "https://api.telegram.org/bot" . BOT_TOKEN . "/setWebhook?url=" . urlencode($webhook_url);
 $result = file_get_contents($url);

echo $result;
?>
