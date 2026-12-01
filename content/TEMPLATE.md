---
title: Yazının başlığı
date: 2026-12-01
summary: Listede ve arama motorlarında görünecek 1-2 cümlelik özet.
tags: [nlp, research]
lang: tr
draft: true
---

Bu dosyayı `content/blog/YYYY-AA-GG-kisa-baslik.md` adıyla kopyala.
URL, tarih önekinden sonraki kısım olur: `/blog/kisa-baslik`.

- `lang`: `tr` veya `en` (yazının dili)
- `draft: true` olduğu sürece yazı sadece `npm run dev`'de görünür, canlıda görünmez.
  Yayınlamak için bu satırı sil.

## Alt başlık

Normal **Markdown** yazabilirsin: listeler, tablolar, [linkler](https://example.com), kod blokları:

```python
import faiss
index = faiss.IndexFlatIP(768)
```

Görseller için dosyayı `public/blog/` altına koy ve `![açıklama](/blog/gorsel.png)` şeklinde kullan.
