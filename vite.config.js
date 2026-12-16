// Kökteki her .html DOSYASI ayrı bir sayfa olarak derlenir (index.html, hakkimizda.html, iletisim.html ...).
// Yeni sayfa eklemek için kök dizine yeni bir .html dosyası koymak yeterlidir; bu dosyayı değiştirmeniz gerekmez.
// Atlananlar: dizinler (örn. "foo.html/"), nokta ile başlayan adlar (".gizli.html"), adında # ? % geçenler (URL'de
// bozulur), alt dizinlerdeki .html dosyaları (yalnız kök sayfalar derlenir). Türkçe harf ve boşluk serbesttir.
import { defineConfig } from 'vite'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const kok = fileURLToPath(new URL('.', import.meta.url))

const sayfalar = Object.fromEntries(
  readdirSync(kok, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith('.html') && !d.name.startsWith('.') && !/[#?%]/.test(d.name))
    .map((d) => d.name)
    .sort()
    .map((ad) => [ad.slice(0, -'.html'.length), join(kok, ad)]),
)

export default defineConfig({
  // Göreli yollar: site bir alt yolda (önizleme) da, kökte de aynı çalışır.
  base: './',
  build: {
    rollupOptions: { input: sayfalar },
  },
})
