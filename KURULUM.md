# 🎄 Yılbaşı Çekilişi — Kurulum Rehberi

## Genel Mimari

```
index.html   → Ana sayfa (iki buton)
katil.html   → Katılımcı sayfası (isim ekle, tabloyu gör)
admin.html   → Admin paneli (şifreli, çekilişi başlat)
api/check-password.js → Vercel serverless: şifre kontrolü
Firebase Realtime DB  → Gerçek zamanlı veri
```

---

## Adım 1 — Firebase Kurulumu

1. [console.firebase.google.com](https://console.firebase.google.com) adresine git
2. **"Add project"** → proje adı ver (örn. `yilbasi-cekilisi`)
3. Sol menü → **Build → Realtime Database → Create Database**
   - Bölge: `europe-west1` (en yakın)
   - Mod: **Test mode** (şimdilik, kuralları sonra güncelleyeceğiz)
4. Sol menü → **Project Settings (⚙️) → General → Your apps → Web (</>)**
   - Uygulama adı ver, **Register**
   - Çıkan `firebaseConfig` değerlerini kopyala

### Firebase Güvenlik Kuralları

Realtime Database → **Rules** sekmesine tıkla, `firebase-rules.json` içeriğini yapıştır:

```json
{
  "rules": {
    "status": { ".read": true, ".write": false },
    "participants": {
      ".read": true,
      "$uid": { ".write": "!data.exists()" }
    },
    "pairs": { ".read": true, ".write": false }
  }
}
```

> Bu kurallar: herkes okuyabilir, herkes **bir kez** isim ekleyebilir, silme/güncelleme sadece admin yapabilir (Vercel API üzerinden).

---

## Adım 2 — HTML dosyalarına Firebase config ekle

`public/katil.html` ve `public/admin.html` içindeki `%%FIREBASE_...%%` yer tutucularını Firebase'den kopyaladığın değerlerle değiştir:

```js
const firebaseConfig = {
  apiKey:            "AIzaSy...",          // ← buraya
  authDomain:        "proje.firebaseapp.com",
  databaseURL:       "https://proje-default-rtdb.europe-west1.firebasedatabase.app",
  projectId:         "proje-adı",
  storageBucket:     "proje-adı.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123:web:abc"
};
```

> **Not:** Firebase client config değerleri public olmak zorunda — güvenlik DB kurallarından gelir, config'den değil.

---

## Adım 3 — GitHub'a yükle

```bash
cd yilbasi-cekilisi
git init
git add .
git commit -m "🎄 Yılbaşı çekilişi uygulaması"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/yilbasi-cekilisi.git
git push -u origin main
```

---

## Adım 4 — Vercel'e deploy et

1. [vercel.com](https://vercel.com) → **New Project → Import** → GitHub repoyu seç
2. **Framework Preset:** `Other`
3. **Root Directory:** `.` (değiştirme)
4. **Environment Variables** bölümüne şunu ekle:

| Key | Value |
|-----|-------|
| `ADMIN_PASSWORD` | `istediğin_şifre` |

5. **Deploy** butonuna bas → birkaç saniyede yayında!

---

## Adım 5 — Test et

- `https://siteadın.vercel.app` → Ana sayfa
- **Adımı Ekle** butonuna bas → isim ekle
- **Admin Girişi** → şifreyi gir → Çekilişi Başlat
- Katılımcılar kendi sayfalarını yenileyince eşleşmelerini görür

---

## Kullanım Akışı

```
Herkes → index.html
         ↓
  [Adımı Ekle]      [Admin Girişi]
         ↓                 ↓
   katil.html         admin.html
  - İsim yaz        - Şifre gir
  - Tabloya bak     - Katılımcıları gör
  - Çekiliş sonrası - Çekilişi başlat
    eşleşmeni gör   - İstersen sıfırla
```

---

## Sık Sorulan Sorular

**Çekiliş sonrası birisi eşleşmesini göremezse?**
→ Aynı cihaz/tarayıcıdan `katil.html`'e girmesi lazım (localStorage'dan tanınır).

**Admin şifresi değiştirmek istersen?**
→ Vercel Dashboard → Settings → Environment Variables → `ADMIN_PASSWORD` güncelle → Redeploy.

**Yeni çekiliş yapmak istersen?**
→ Admin paneli → "Sıfırla" → tekrar "Çekilişi Başlat".
