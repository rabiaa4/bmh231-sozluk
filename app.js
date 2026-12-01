let tumKavramlar = [];

const aramaKutusu = document.getElementById("aramaKutusu");
const kategoriFiltre = document.getElementById("kategoriFiltre");
const kartListesi = document.getElementById("kartListesi");
const sonucBilgisi = document.getElementById("sonucBilgisi");

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("kavramlar.json okunamadı.");

    const veri = await yanit.json();
    tumKavramlar = Array.isArray(veri) ? veri : (veri.kavramlar || []);

    kategorileriDoldur(tumKavramlar);
    listeyiGuncelle();
  } catch (hata) {
    sonucBilgisi.textContent = "Hata: kavramlar.json yüklenirken sorun oluştu. Sayfayı yerel bir sunucu (Live Server) üzerinden açtığınızdan emin olun.";
    console.error(hata);
  }
}

function alanOku(nesne, anahtarlar, varsayilan = "") {
  for (const anahtar of anahtarlar) {
    if (nesne[anahtar] !== undefined && nesne[anahtar] !== null) {
      return String(nesne[anahtar]);
    }
  }
  return varsayilan;
}

function kategorileriDoldur(liste) {
  const kategoriler = new Set();
  liste.forEach((item) => {
    const kat = alanOku(item, ["kategori", "category", "tur"], "Genel");
    if (kat) kategoriler.add(kat);
  });

  kategoriler.forEach((kat) => {
    const secenek = document.createElement("option");
    secenek.value = kat;
    secenek.textContent = kat;
    kategoriFiltre.appendChild(secenek);
  });
}

function listeyiGuncelle() {
  const aranan = aramaKutusu.value.trim().toLowerCase();
  const seciliKategori = kategoriFiltre.value;

  const filtrelenen = tumKavramlar.filter((item) => {
    const baslik = alanOku(item, ["kavram", "terim", "baslik", "ad", "term"]).toLowerCase();
    const aciklama = alanOku(item, ["aciklama", "tanim", "icerik", "description"]).toLowerCase();
    const kategori = alanOku(item, ["kategori", "category", "tur"], "Genel");

    const kategoriUyuyor = seciliKategori === "Tümü" || kategori === seciliKategori;
    const aramaUyuyor = !aranan || baslik.includes(aranan) || aciklama.includes(aranan);

    return kategoriUyuyor && aramaUyuyor;
  });

  sonucBilgisi.textContent = `Toplam ${tumKavramlar.length} kavramdan ${filtrelenen.length} tanesi gösteriliyor.`;
  kartListesi.innerHTML = "";

  if (filtrelenen.length === 0) {
    kartListesi.innerHTML = "<p>Arama kriterinize uygun kavram bulunamadı.</p>";
    return;
  }

  filtrelenen.forEach((item) => {
    const baslik = alanOku(item, ["kavram", "terim", "baslik", "ad", "term"], "İsimsiz Kavram");
    const aciklama = alanOku(item, ["aciklama", "tanim", "icerik", "description"], "");
    const kategori = alanOku(item, ["kategori", "category", "tur"], "Genel");
    const ornek = alanOku(item, ["ornek", "kod", "example"], "");

    const kart = document.createElement("article");
    kart.className = "card";

    const etiket = document.createElement("span");
    etiket.className = "badge";
    etiket.textContent = kategori;

    const h2 = document.createElement("h2");
    h2.textContent = baslik;

    const p = document.createElement("p");
    p.textContent = aciklama;

    kart.append(etiket, h2, p);

    if (ornek) {
      const kod = document.createElement("code");
      kod.textContent = ornek;
      kart.appendChild(kod);
    }

    kartListesi.appendChild(kart);
  });
}

aramaKutusu.addEventListener("input", listeyiGuncelle);
kategoriFiltre.addEventListener("change", listeyiGuncelle);

kavramlariYukle();
