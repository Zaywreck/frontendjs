---
title: 3.6M Ürün Yorumu Üzerinde FAISS ile Anlamsal Arama ve Sınıflandırma
date: 2025-05-12
summary: Kaggle'da GPU hızlandırmasıyla, sentence-transformers ve FAISS kullanarak 3.6 milyon ürün yorumu üzerinde bir öneri sistemi ve duygu sınıflandırma deneyi.
tags: [nlp, faiss, information-retrieval, kaggle]
lang: tr
---

Yeni bir projemi paylaşmaktan heyecan duyuyorum! Kaggle'da GPU hızlandırması kullanarak, ürün yorumları için **FAISS tabanlı bir öneri sistemi** ve bir **sınıflandırma deneyi** geliştirdim.

## Ne yaptım?

- **Embedding:** `sentence-transformers` kütüphanesiyle 3.6 milyon ürün yorumunu vektörlere dönüştürdüm.
- **İndeksleme ve arama:** Bu vektörleri FAISS'te indeksleyerek, serbest metinle yazılan bir kullanıcı sorgusuna en ilgili yorumları hızlıca getiren bir arama hattı kurdum.
- **Sınıflandırma:** Aynı embedding'ler üzerinde Logistic Regression, Random Forest ve LightGBM gibi modellerle duygu tahmini performansını değerlendirdim.

## Sonuçlar

360 bin doğrulama örneği üzerinde:

| Model | Doğruluk |
| --- | --- |
| Logistic Regression | %91,95 |
| Random Forest | %87,64 |

Proje, büyük ölçekte verimli benzerlik aramasının ve makine öğrenmesinin nasıl ölçeklenebileceğini gösteriyor; sonuçlar ileri analiz için kaydedildi.

## Kod

Tüm not defterine ve detaylara [Kaggle üzerinden](https://www.kaggle.com/code/zaywreck/faiss-classificafition-reviews) göz atabilirsiniz.

Bu çalışmadaki iş birliği ve değerli katkıları için takım arkadaşım **Sena Nur Eren**'e çok teşekkürler.
