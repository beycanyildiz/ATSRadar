<div align="center">
  <img src="./public/logo.png" alt="ATS Radar Logo" width="200" />
  <h1>🎯 ATS Radar</h1>
  <p><b>"CV'niz radara takılmasın, mülakata dönüşsün!"</b></p>
  
  [![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![Gemini AI](https://img.shields.io/badge/Gemini_AI-Pro-orange?style=for-the-badge&logo=google-gemini)](https://ai.google.dev/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
</div>

---

## 🌟 Proje Hakkında

ATS Radar, iş arayanların başvurularını yapay zeka ile optimize etmelerine yardımcı olan **ücretsiz ve açık kaynaklı bir SaaS platformudur.** Gelişmiş ATS (Applicant Tracking System) simülasyonu sayesinde CV'nizi gerçek bir insan kaynakları perspektifiyle analiz eder.

### Neden ATS Radar?
Pek çok yetenekli aday, CV'leri ATS filtrelerine takıldığı için hayallerindeki işe veda ediyor. ATS Radar bu süreci şeffaflaştırır ve size şu soruların cevabını verir:
- CV'm bu iş tanımı için yeterli mi?
- Hangi kritik anahtar kelimeleri kaçırıyorum?
- AI tabanlı bir analizde CV'm nasıl görünüyor?

---

## ✨ Öne Çıkan Özellikler

### 📊 Akıllı ATS Analizörü
*   **0-100 Uyum Puanı:** İş ilanıyla olan semantik eşleşmenin anlık hesaplanması.
*   **Anahtar Kelime Madenciliği:** Eksik olan teknik ve sosyal becerilerin tespiti.
*   **Aksiyon Odaklı Geri Bildirim:** "Şunu yaparsan puanın şu kadar artar" şeklinde net yönergeler.

### 🪄 Otomatik Profil Çıkarma
*   PDF formatındaki CV'nizden eğitim, deneyim ve yeteneklerin AI ile otomatik ayrıştırılması.
*   Bir kez yükle, her iş ilanı için farklı analizler yap.

### 🤖 AI Kariyer Danışmanı
*   **Context-Aware Chat:** Profilinize ve geçmiş taramalarınıza hakim chatbot.
*   **Mülakat Hazırlığı:** Seçtiğiniz iş ilanına özel olası mülakat soruları ve yanıt stratejileri.

### 🔒 Güvenlik ve Gizlilik
*   **PDF Güvenliği:** Cloudinary ile güvenli dosya yönetimi.
*   **Bot Koruması:** Cloudflare Turnstile entegrasyonu.
*   **Rate Limiting:** Adil kullanım için Upstash Redis tabanlı sınırlamalar.

---

## 🛠 Teknoloji Yığını

| Katman | Teknoloji |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), Tailwind CSS, Framer Motion |
| **Backend** | Next.js API Routes, NextAuth.js |
| **Veritabanı** | MongoDB (Mongoose), Upstash Redis |
| **Yapay Zeka** | Google Gemini 1.5 Pro / Flash |
| **Depolama** | Cloudinary (Secure PDF Storage) |
| **UI Bileşenleri** | Shadcn/UI, Lucide React |

---

## 🚀 Hızlı Başlangıç

### 1. Gereksinimler
- Node.js 18.x veya üzeri
- MongoDB Hesabı (Atlas)
- Google AI Studio API Key
- Cloudinary & Upstash Cloud Hesapları

### 2. Kurulum
```bash
# Repoyu klonlayın
git clone https://github.com/beycanyildiz/ATSRadar.git

# Bağımlılıkları yükleyin
npm install

# Ortam değişkenlerini ayarlayın
cp .env.example .env.local
```

### 3. Yapılandırma
`.env.local` dosyasını açın ve gerekli API anahtarlarını girin. **Not:** `.env` dosyasını asla paylaşmayın!

### 4. Çalıştırma
```bash
npm run dev
```
Uygulamanız [http://localhost:3000](http://localhost:3000) adresinde hazır olacaktır.

---

## 📁 Proje Yapısı

```text
src/
├── app/              # Sayfa yapıları ve API endpointleri
├── components/       # Reusable UI bileşenleri
├── lib/              # Veritabanı, AI ve Storage servisleri
├── models/           # Mongoose veri modelleri
└── types/            # TypeScript tip tanımlamaları
```

---

## 📝 Lisans ve Katkıda Bulunma

Bu proje **MIT Lisansı** ile lisanslanmıştır. Katkıda bulunmak isterseniz:
1. Projeyi çatallayın (Fork).
2. Yeni bir özellik dalı açın (Feature branch).
3. Değişikliklerinizi kaydedin (Commit).
4. Bir Pull Request oluşturun.

---

<div align="center">
  <p>❤️ <b>ATS Radar</b> ile kariyerinizin kontrolünü elinize alın.</p>
  <a href="https://github.com/beycanyildiz/ATSRadar" target="_blank">
    <img src="https://img.shields.io/github/stars/beycanyildiz/ATSRadar?style=social" alt="STARS" />
  </a>
</div>
