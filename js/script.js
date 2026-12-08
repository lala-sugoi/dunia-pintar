
function mulaiBelajar() {
    document.getElementById("belajar").scrollIntoView({
        behavior: "smooth"
    });
}

function pilihMateri(materi) {
    alert("Asyik! Kamu memilih " + materi + "! 🎉");
}

// DATABASE PERTANYAAN
const pertanyaan = [
    {
        soal: "Apa yang dibutuhkan tumbuhan untuk fotosintesis?",
        pilihan: [
            "Cahaya matahari",
            "Plastik",
            "Asap",
            "Batu"
        ],
        benar: 0
    },
    {
        soal: "Bagian tumbuhan yang menyerap air adalah?",
        pilihan: [
            "Daun",
            "Bunga",
            "Akar",
            "Buah"
        ],
        benar: 2
    },
    {
        soal: "Apa warna daun yang umumnya sehat?",
        pilihan: [
            "Biru",
            "Hijau",
            "Ungu",
            "Hitam"
        ],
        benar: 1
    },
    {
        soal: "Di mana tumbuhan biasanya tumbuh?",
        pilihan: [
            "Di dalam plastik",
            "Di atas awan",
            "Di dalam api",
            "Di tanah"
        ],
        benar: 3
    },
    {
        soal: "Apa fungsi bunga bagi banyak tumbuhan?",
        pilihan: [
            "Membantu perkembangbiakan",
            "Menyerap air dari tanah",
            "Mengambil mineral",
            "Menopang batang"
        ],
        benar: 0
    }
];

let nomor = 0;
let skor = 0;
let bintang = 0;

function tampilkanKuis() {
    const area = document.getElementById("quiz-content");

    if (nomor >= pertanyaan.length) {
        area.innerHTML = `
            <h2>🎉 Kuis Selesai!</h2>
            <div class="quiz-stars">
                ${"⭐".repeat(bintang)}
            </div>
            <h3>Skor: ${skor} / 100</h3>
            <p>Kamu mendapatkan ${bintang} bintang!</p>
            <button onclick="ulangKuis()">Main Lagi 🔄</button>
        `;
        return;
    }

    const q = pertanyaan[nomor];
    const persen = (nomor / pertanyaan.length) * 100;

    area.innerHTML = `
        <p>Pertanyaan ${nomor + 1} dari ${pertanyaan.length}</p>

        <div class="quiz-progress">
            <div style="width:${persen}%"></div>
        </div>

        <div class="quiz-stars">
            ⭐ ${bintang}
        </div>

        <div class="quiz-question">${q.soal}</div>

        ${q.pilihan.map((pilihan, i) => `
            <button class="quiz-option"
                onclick="jawab(${i})">
                ${String.fromCharCode(65 + i)}. ${pilihan}
            </button>
        `).join("")}

        <p id="feedback"></p>
    `;
}

function jawab(pilihan) {
    const q = pertanyaan[nomor];
    const tombol = document.querySelectorAll(".quiz-option");

    tombol.forEach((btn, i) => {
        btn.disabled = true;

        if (i === q.benar) {
            btn.classList.add("correct");
        }

        if (i === pilihan && i !== q.benar) {
            btn.classList.add("wrong");
        }
    });

    const benar = pilihan === q.benar;

    if (benar) {
        skor += 20;
        bintang++;
    }

    document.getElementById("feedback").innerHTML =
        benar
        ? "Hebat! Jawabanmu benar! ⭐"
        : "Belum tepat, yuk belajar lagi! 💚";

    const lanjut = document.createElement("button");
    lanjut.textContent = "Lanjut ➜";

    lanjut.onclick = function() {
        nomor++;
        tampilkanKuis();
    };

    document.getElementById("quiz-content")
        .appendChild(lanjut);
}

function ulangKuis() {
    nomor = 0;
    skor = 0;
    bintang = 0;
    tampilkanKuis();
}

// Tampilkan kuis saat halaman dibuka
tampilkanKuis();

