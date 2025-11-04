const express = require('express');
const XLSX = require('xlsx');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();
const PORT = process.env.PORT || 3000;

// Swagger dokümantasyonu
const swaggerDocument = YAML.load('./swagger.yaml');

// Middleware
app.use(express.json());

// Swagger UI endpoint
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

/**
 * Ana Sayfa - API Bilgisi
 */
app.get('/', (req, res) => {
    res.json({
        service: 'Excel Data API - POC',
        version: '1.0.0',
        endpoints: {
            data: 'GET /data - Excel verilerini JSON olarak döner',
            health: 'GET /health - Health check',
            swagger: 'GET /api-docs - Swagger UI dokümantasyonu'
        },
        author: 'Kaan Karaca'
    });
});

/**
 * Excel Data Endpoint
 * Excel dosyasındaki verileri JSON olarak döner
 */
app.get('/data', async (req, res) => {
    try {
        console.log('📊 Excel verileri istendi');
        
        // Excel dosyasının yolunu belirle
        const excelFilePath = path.join(__dirname, 'Range.xlsx');
        
        // Excel dosyasını oku
        const workbook = XLSX.readFile(excelFilePath);
        
        // İlk sayfayı al
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Worksheet'i JSON'a çevir
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        // Null, undefined ve boş değerleri 0'a çevir
        const cleanedData = jsonData.map(row => {
            const cleanedRow = {};
            for (const key in row) {
                const value = row[key];
                // Eğer değer null, undefined, boş string veya NaN ise 0 yap
                if (value === null || value === undefined || value === '' || (typeof value === 'number' && isNaN(value))) {
                    cleanedRow[key] = 0;
                } else {
                    cleanedRow[key] = value;
                }
            }
            return cleanedRow;
        });
        
        console.log(`✅ ${cleanedData.length} kayıt başarıyla okundu`);
        
        res.json({
            success: true,
            totalRecords: cleanedData.length,
            sheetName: sheetName,
            data: cleanedData
        });
        
    } catch (error) {
        console.error('❌ Hata:', error.message);
        res.status(500).json({
            success: false,
            error: error.message,
            message: 'Excel dosyası okunurken bir hata oluştu'
        });
    }
});

/**
 * Health Check Endpoint
 */
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'Excel Data API',
        version: '1.0.0'
    });
});

// Server başlat
app.listen(PORT, () => {
    console.log('\n' + '🎉'.repeat(30));
    console.log('🚀 Excel Data API Başlatıldı!');
    console.log('='.repeat(60));
    console.log(`📡 Port: ${PORT}`);
    console.log(`🌐 Base URL: http://localhost:${PORT}`);
    console.log('='.repeat(60));
    console.log('📍 Endpoints:');
    console.log(`   🟢 GET    http://localhost:${PORT}/           - API info`);
    console.log(`   🔵 GET    http://localhost:${PORT}/data       - Excel data`);
    console.log(`   🟡 GET    http://localhost:${PORT}/health     - Health check`);
    console.log(`   📚 GET    http://localhost:${PORT}/api-docs   - Swagger UI`);
    console.log('='.repeat(60));
    console.log('✨ Server hazır ve istekleri bekliyor...\n');
});

