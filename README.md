# Excel Data API - POC

Excel dosyasındaki verileri JSON formatında dönen basit bir Node.js API'si.

## 🚀 Özellikler

- ✅ Excel dosyasını otomatik okur (`Range.xlsx`)
- ✅ JSON formatında veri döner
- ✅ Heroku'ya deployment hazır
- ✅ Basit ve hızlı POC yapısı

## 📋 Gereksinimler

- Node.js >= 14.0.0
- npm

## 🛠️ Kurulum

### Lokal Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Sunucuyu başlat
npm start
```

Sunucu `http://localhost:3000` adresinde çalışacaktır.

## 📡 API Endpoints

### 1. Ana Sayfa
```
GET /
```
API hakkında bilgi döner.

### 2. Excel Verileri
```
GET /data
```
Excel dosyasındaki tüm verileri JSON formatında döner.

**Örnek Response:**
```json
{
  "success": true,
  "totalRecords": 10,
  "sheetName": "Sheet1",
  "data": [
    {
      "Column1": "Value1",
      "Column2": "Value2"
    }
  ]
}
```

### 3. Health Check
```
GET /health
```
Servisin durumunu kontrol eder.

## 🌐 Heroku Deployment

### 1. Heroku CLI Kurulumu
```bash
# Heroku CLI'yi indir ve kur
# https://devcenter.heroku.com/articles/heroku-cli
```

### 2. Git Repository Oluştur
```bash
git init
git add .
git commit -m "Initial commit - Excel Data API POC"
```

### 3. Heroku App Oluştur
```bash
# Yeni Heroku app oluştur
heroku create excel-data-api-poc

# Veya mevcut app'e bağlan
heroku git:remote -a YOUR_APP_NAME
```

### 4. Deploy
```bash
git push heroku master
```

### 5. Kontrol
```bash
# Logs kontrol et
heroku logs --tail

# App'i aç
heroku open
```

## 🧪 Test

### Lokal Test
```bash
# API bilgisi
curl http://localhost:3000/

# Excel verileri
curl http://localhost:3000/data

# Health check
curl http://localhost:3000/health
```

### Production Test
```bash
# API bilgisi
curl https://YOUR_APP_NAME.herokuapp.com/

# Excel verileri
curl https://YOUR_APP_NAME.herokuapp.com/data

# Health check
curl https://YOUR_APP_NAME.herokuapp.com/health
```

## 📝 Notlar

- Excel dosyası (`Range.xlsx`) projenin root dizininde olmalıdır
- Heroku'ya deploy ederken Excel dosyası otomatik olarak yüklenecektir
- Şu anda sadece GET endpoint'i bulunmaktadır (POC aşaması)
- Input parametresi gerekmez, tüm Excel verilerini döner

## 👤 Author

**Kaan Karaca**

## 📄 License

MIT

