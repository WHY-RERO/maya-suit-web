# Maya Süit — Butik Otel Web Sitesi

Karaman'ın tarihi Kirişçi Mahallesi'nde, Yunus Emre Camii'nin yanında bulunan 16 süitli butik konaklama tesisi **Maya Süit** için hazırlanmış tanıtım ve rezervasyon sitesi.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)

## Özellikler

- Açılış animasyonu, paralaks kaydırma ve görünür olunca beliren bölümler
- Hikâye, süitler, deneyim, Karaman rehberi, rezervasyon ve iletişim bölümleri
- WhatsApp üzerinden rezervasyon talebi
- Gömülü Google Haritalar konumu
- Mobil menü ve tamamen duyarlı tasarım
- Harici kütüphane yok; saf HTML, CSS ve JavaScript

## Yapılandırma

Rezervasyon taleplerinin gideceği WhatsApp numarası `script.js` dosyasının ilk satırındadır:

```js
const WHATSAPP_NO = "905xxxxxxxxx"; // ülke koduyla, boşluksuz
```

## Çalıştırma

```bash
python -m http.server 8080
# http://localhost:8080
```

## Proje yapısı

```
index.html     sayfa yapısı
style.css      tasarım ve animasyonlar
script.js      menü, kaydırma efektleri, rezervasyon formu
img/           otel ve Karaman görselleri
```

## Geliştirici

**RERO** · Diyarbakır, Türkiye
GitHub: [@WHY-RERO](https://github.com/WHY-RERO) · Web: [why-reronuzzz.com](https://why-reronuzzz.com)
