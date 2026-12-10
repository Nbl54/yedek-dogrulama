# Yedek Doğrulama

Kaynak ve yedek klasörlerini göreli dosya yolu ve SHA-256 özeti üzerinden karşılaştırır.

## Deneme

Node.js 22 veya üzeri ile proje klasöründe çalıştırın.

PowerShell ile örnek klasörleri hazırlayın.

```powershell
New-Item -ItemType Directory -Force kaynak, yedek
'Yedek örneği' | Set-Content kaynak/belge.txt
Copy-Item kaynak/belge.txt yedek/belge.txt
node arac.mjs kaynak yedek
```

Araç dosya içeriklerini karşılaştırır ve fark bulduğunda çıkış kodu 1 döner. Boş klasörler, sembolik bağlantılar ve dosya izinleri kapsam dışıdır.
