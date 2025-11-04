# 🚀 Heroku Deployment Talimatları

## 📋 Ön Hazırlık

### 1. Heroku CLI Kurulumu
Eğer kurulu değilse [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)'yi indirip kurun.

### 2. Heroku Login
```bash
heroku login
```

## 🔧 Deployment Adımları

### 1. Git Repository Oluştur
```bash
# Git repo başlat (eğer yoksa)
git init

# Tüm dosyaları ekle
git add .

# İlk commit
git commit -m "Initial commit - Excel Data API POC"
```

### 2. Heroku App Oluştur
```bash
# Yeni app oluştur (Heroku otomatik isim verecek)
heroku create

# VEYA özel isimle oluştur
heroku create excel-data-api-poc

# VEYA mevcut uygulamanıza bağlanın (purchasepricesync-c648ae324f17 yapısında)
heroku git:remote -a YOUR_APP_NAME
```

### 3. Deploy
```bash
# Master branch'i Heroku'ya push et
git push heroku master

# VEYA main branch kullanıyorsanız
git push heroku main
```

### 4. App'i Aç
```bash
# Tarayıcıda aç
heroku open

# Logs izle
heroku logs --tail
```

## 📊 Test Komutları

### Health Check
```bash
curl https://YOUR_APP_NAME.herokuapp.com/health
```

### Excel Data Endpoint
```bash
curl https://YOUR_APP_NAME.herokuapp.com/data
```

### API Info
```bash
curl https://YOUR_APP_NAME.herokuapp.com/
```

## 🔄 Güncelleme Yapmak

```bash
# Değişiklikleri commit et
git add .
git commit -m "Update message"

# Heroku'ya push et
git push heroku master
```

## 🐛 Sorun Giderme

### Logs Kontrol
```bash
# Canlı log izle
heroku logs --tail

# Son 100 satır
heroku logs -n 100
```

### Restart
```bash
heroku restart
```

### Config Vars
```bash
# Tüm config değişkenlerini göster
heroku config

# Yeni değişken ekle
heroku config:set KEY=VALUE
```

## 📝 Önemli Notlar

- ✅ `Range.xlsx` dosyası otomatik olarak deploy edilecektir
- ✅ Node.js versiyonu package.json'da belirtilmiştir (>=14.0.0)
- ✅ Heroku otomatik olarak PORT değişkenini ayarlar
- ✅ Procfile ile web dyno yapılandırılmıştır

## 🌐 Heroku Dashboard

Uygulamanızı yönetmek için:
https://dashboard.heroku.com/apps/YOUR_APP_NAME

### Settings > Config Vars
Burada environment variables ekleyebilirsiniz (gerekirse).

### Resources
Dyno'ları yönetebilirsiniz.

### Activity
Deployment geçmişini görebilirsiniz.

## ✅ Başarılı Deployment Kontrolü

1. ✅ App açılıyor mu? → `heroku open`
2. ✅ Health check çalışıyor mu? → `curl .../health`
3. ✅ Excel data geliyor mu? → `curl .../data`
4. ✅ Logs temiz mi? → `heroku logs --tail`

