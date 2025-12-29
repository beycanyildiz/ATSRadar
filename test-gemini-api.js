/**
 * Gemini API Key Test Script
 * Bu script, .env dosyanızdaki GEMINI_API_KEY'in çalışıp çalışmadığını test eder
 */

require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });

const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testGeminiAPI() {
    console.log('🔍 Gemini API Key Test Başlatılıyor...\n');
    
    // API Key kontrolü
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
        console.error('❌ HATA: GEMINI_API_KEY bulunamadı!');
        console.log('\n📝 Lütfen .env veya .env.local dosyanıza şunu ekleyin:');
        console.log('   GEMINI_API_KEY=your_api_key_here\n');
        process.exit(1);
    }
    
    console.log(`✅ API Key bulundu: ${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}`);
    console.log(`   Uzunluk: ${apiKey.length} karakter\n`);
    
    // Test edilecek modeller
    const modelsToTest = [
        'gemini-2.0-flash-exp',
        'gemini-2.5-flash',
        'gemini-2.0-flash',
        'gemini-1.5-flash-latest',
        'gemini-1.5-flash',
        'gemini-1.5-pro',
        'gemini-pro',
        'gemini-1.0-pro'
    ];
    
    const genAI = new GoogleGenerativeAI(apiKey);
    
    console.log('🧪 Modeller test ediliyor...\n');
    
    for (const modelName of modelsToTest) {
        try {
            console.log(`📌 ${modelName} test ediliyor...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            
            // Basit bir test prompt'u
            const result = await model.generateContent('Say hello in one word');
            const response = result.response;
            const text = response.text();
            
            console.log(`   ✅ BAŞARILI! Cevap: "${text.trim()}"\n`);
            console.log(`\n🎉 Çalışan Model: ${modelName}`);
            console.log(`\n💡 src/lib/ai/gemini.ts dosyasında bu modeli kullanabilirsiniz:\n`);
            console.log(`   const model = getGeminiModel("${modelName}", { temperature: 0.1 });\n`);
            return;
            
        } catch (error) {
            const errorMsg = error.message || error.toString();
            if (errorMsg.includes('403')) {
                console.log(`   ❌ 403 Forbidden - API Key geçersiz veya yetkisiz\n`);
            } else if (errorMsg.includes('404')) {
                console.log(`   ❌ 404 Not Found - Model bulunamadı\n`);
            } else {
                console.log(`   ❌ Hata: ${errorMsg.substring(0, 100)}...\n`);
            }
        }
    }
    
    console.log('\n❌ Tüm modeller başarısız oldu!');
    console.log('\n🔧 Olası sorunlar:');
    console.log('   1. API Key yanlış veya geçersiz');
    console.log('   2. API Key bu modellere erişim izni yok');
    console.log('   3. Google AI Studio\'dan yeni bir API key alın: https://aistudio.google.com/apikey');
    console.log('   4. API key\'in başında/sonunda gereksiz boşluk olmamalı\n');
}

testGeminiAPI().catch(error => {
    console.error('\n❌ Beklenmeyen hata:', error);
    process.exit(1);
});

