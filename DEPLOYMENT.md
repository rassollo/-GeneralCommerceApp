# إرشادات نشر الواجهة الخلفية (Backend) على Hostinger VPS

هذا الدليل يشرح كيفية نشر تطبيق Node.js (الواجهة الخلفية) على خادم VPS من Hostinger.

## 1. متطلبات الخادم

تأكد من أن الخادم الخاص بك يحتوي على البرامج التالية. يمكنك تثبيتها باستخدام مدير الحزم الخاص بتوزيعة لينكس التي تستخدمها (مثل `apt` لـ Ubuntu/Debian).

- **Node.js**: (يفضل إصدار 14 أو أحدث)
- **npm**: (يأتي مع Node.js)
- **Git**: (لنقل الملفات)
- **Nginx**: (سيعمل كـ reverse proxy)
- **pm2**: (لإدارة عملية Node.js وتشغيلها بشكل دائم)

```bash
# (مثال على Ubuntu)
sudo apt update
sudo apt install -y nodejs npm git nginx
sudo npm install -g pm2
```

## 2. نقل ملفات المشروع إلى الخادم

أفضل طريقة لنقل الملفات هي عبر Git. إذا لم يكن مشروعك على Git، يمكنك رفعه إلى خدمة مثل GitHub أو GitLab.

1.  **اتصل بالخادم عبر SSH**:
    ```bash
    ssh your_username@your_server_ip
    ```

2.  **استنسخ المستودع (Clone the repository)**:
    ```bash
    git clone <your_repository_url> /var/www/general-commerce-backend
    ```

## 3. تثبيت التبعيات وتشغيل التطبيق

1.  **انتقل إلى مجلد المشروع**:
    ```bash
    cd /var/www/general-commerce-backend/backend
    ```

2.  **تثبيت الحزم**:
    ```bash
    npm install
    ```

3.  **تشغيل الخادم باستخدام pm2**:
    `pm2` سيضمن أن تطبيقك يبقى قيد التشغيل حتى بعد إعادة تشغيل الخادم.
    ```bash
    pm2 start index.js --name "GeneralCommerceAPI"
    ```

4.  **حفظ إعدادات pm2**:
    ```bash
    pm2 save
    ```

## 4. إعداد Nginx كـ Reverse Proxy

سيقوم Nginx بتوجيه الطلبات من الإنترنت (على المنفذ 80) إلى تطبيق Node.js الذي يعمل على المنفذ 4000.

1.  **إنشاء ملف إعدادات جديد لـ Nginx**:
    ```bash
    sudo nano /etc/nginx/sites-available/general-commerce
    ```

2.  **أضف المحتوى التالي** (استبدل `your_domain.com` باسم النطاق الخاص بك أو عنوان IP الخادم):
    ```nginx
    server {
        listen 80;
        server_name your_domain.com www.your_domain.com;

        location / {
            proxy_pass http://localhost:4000; # توجيه الطلبات إلى المنفذ الذي يعمل عليه تطبيقك
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }
    ```

3.  **تفعيل الموقع** عن طريق إنشاء رابط رمزي:
    ```bash
    sudo ln -s /etc/nginx/sites-available/general-commerce /etc/nginx/sites-enabled/
    ```

4.  **اختبر إعدادات Nginx وأعد تشغيله**:
    ```bash
    sudo nginx -t
    sudo systemctl restart nginx
    ```

## 5. تحديث تطبيق الأندرويد

أخيرًا، لا تنس تحديث عناوين URL في تطبيق الأندرويد (في ملفات الشاشات مثل `LoginScreen.js`, `RegisterScreen.js`, etc.) من `http://localhost:4000` إلى عنوان الخادم العام الخاص بك:

`http://your_domain.com`

بهذا تكون الواجهة الخلفية جاهزة لاستقبال الطلبات من تطبيقك!
