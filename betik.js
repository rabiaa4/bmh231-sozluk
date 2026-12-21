let kavramlar = [];
let seciliHafta = "tumu";

const kartListesi = document.getElementById("kart-listesi");
const durumMesaji = document.getElementById("durum-mesaji");
const sayacBilgisi = document.getElementById("sayac-bilgisi");
const aramaKutusu = document.getElementById("arama-kutusu");
const haftaDugmeleri = document.querySelectorAll(".hafta-btn");
const temaDugmesi = document.getElementById("tema-dugmesi");

// 1. JSON dosyasını fetch ile yükle
async function kavramlariYukle() {
  durumMesaji.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }
    kavramlar = await yanit.json();
    durumMesaji.textContent = "";
    listeyiGuncelle();
  } catch (hata) {
    durumMesaji.textContent = "Kavramlar yüklenirken bir hata oluştu: " + hata.message;
    sayacBilgisi.textContent = "";
  }
}

// 2. Kartları ekrana çiz
function kartlariCiz(liste) {
  kartListesi.innerHTML = "";
  sayacBilgisi.textContent = liste.length + " kavram gösteriliyor";

  if (liste.length === 0) {
    durumMesaji.textContent = "Aramanıza uygun kavram yok.";
    return;
  } else {
    durumMesaji.textContent = "";
  }

  liste.forEach(function (item) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = item.terim;

    const haftaEtiket = document.createElement("span");
    haftaEtiket.className = "hafta-etiket";
    haftaEtiket.textContent = "Hafta " + item.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = item.tanim;

    kart.appendChild(baslik);
    kart.appendChild(haftaEtiket);
    kart.appendChild(tanim);
    kartListesi.appendChild(kart);
  });
}

// 3. Arama ve hafta süzgecini birlikte uygula
function listeyiGuncelle() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const filtrelenmis = kavramlar.filter(function (item) {
    const haftaUygun = seciliHafta === "tumu" || String(item.hafta) === seciliHafta;

    const terim = item.terim.toLocaleLowerCase("tr");
    const tanim = item.tanim.toLocaleLowerCase("tr");
    const aramaUygun = terim.includes(aranan) || tanim.includes(aranan);

    return haftaUygun && aramaUygun;
  });

  kartlariCiz(filtrelenmis);
}

// Arama kutusu olayı
aramaKutusu.addEventListener("input", function () {
  listeyiGuncelle();
});

// Hafta düğmeleri olayları
haftaDugmeleri.forEach(function (dugme) {
  dugme.addEventListener("click", function () {
    haftaDugmeleri.forEach(function (btn) {
      btn.classList.remove("secili");
    });
    dugme.classList.add("secili");
    seciliHafta = dugme.dataset.hafta;
    listeyiGuncelle();
  });
});

// Ek özellik: Açık/Koyu tema geçişi
temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("koyu-tema");
  if (document.body.classList.contains("koyu-tema")) {
    temaDugmesi.textContent = "Açık Tema";
  } else {
    temaDugmesi.textContent = "Koyu Tema";
  }
});

// Sayfa açıldığında verileri çek
kavramlariYukle();
