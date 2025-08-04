function showJurusanContent() {
    const selected = document.getElementById("jurusanSelect").value;

    // Sembunyikan semua menu dulu
    document.querySelectorAll('.materi-menu').forEach(menu => menu.classList.add('hidden'));

    // Sembunyikan semua section konten
    document.querySelectorAll('.section-content').forEach(section => section.classList.add('hidden'));

    // Tampilkan menu yang sesuai
    const menu = document.getElementById(`menu-${selected}`);
    if (menu) menu.classList.remove('hidden');

    // Ambil dan tampilkan isi file jurusan
    let file = `${selected}.html`; // Contoh: dkv.html
    fetch(file)
        .then(response => {
            if (!response.ok) throw new Error("Gagal ambil konten");
            return response.text();
        })
        .then(data => {
            document.getElementById("kontenJurusan").innerHTML = data;
        })
        .catch(error => {
            document.getElementById("kontenJurusan").innerHTML = `<p class="text-red-600">${error.message}</p>`;
        });
}

function showSection(sectionId) {
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });
    const section = document.getElementById(sectionId);
    if (section) section.classList.remove('hidden');
}
