document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. GLOBAL: Logout Handler ---
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('sitta_username');
            window.location.href = 'index.html';
        });
    }

    // --- 2. INDEX.HTML (Login Page) ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        // Prevent access if already logged in
        if (localStorage.getItem('sitta_username')) {
            window.location.href = 'dashboard.html';
        }

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = document.getElementById('email').value;
            const passwordInput = document.getElementById('password').value;
            
            // Validasi menggunakan JS dengan mencocokkan dataPengguna dari data.js
            const user = dataPengguna.find(u => u.email === emailInput && u.password === passwordInput);
            
            if (user) {
                // Jika benar, simpan nama user di localStorage dan alihkan ke dashboard.html
                localStorage.setItem('sitta_username', user.nama);
                window.location.href = 'dashboard.html';
            } else {
                // Jika salah, munculkan JS Alert standar
                alert("email/password yang anda masukkan salah");
            }
        });

        // Dialog Modal Logic
        const infoModal = document.getElementById('infoModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalMessage = document.getElementById('modalMessage');
        const closeModal = document.getElementById('closeModal');
        const btnLupaPassword = document.getElementById('btnLupaPassword');
        const btnDaftar = document.getElementById('btnDaftar');

        if (btnLupaPassword && infoModal) {
            btnLupaPassword.addEventListener('click', () => {
                modalTitle.innerText = "Lupa Password";
                modalMessage.innerText = "Silakan hubungi Administrator UPBJJ-UT terdekat untuk mereset password Anda.";
                infoModal.showModal();
            });
        }

        if (btnDaftar && infoModal) {
            btnDaftar.addEventListener('click', () => {
                modalTitle.innerText = "Pendaftaran Akun";
                modalMessage.innerText = "Pendaftaran akun baru saat ini hanya dapat dilakukan melalui portal akademik UT.";
                infoModal.showModal();
            });
        }

        if (closeModal && infoModal) {
            closeModal.addEventListener('click', () => {
                infoModal.close();
            });
        }
    }

    // --- 3. DASHBOARD.HTML (Menu Utama) ---
    const greetingMessage = document.getElementById('greetingMessage');
    if (greetingMessage) {
        // Protect route
        const username = localStorage.getItem('sitta_username');
        if (!username) {
            window.location.href = 'index.html';
        }

        // Fitur "Greeting" dinamis menggunakan JS Date
        const currentHour = new Date().getHours();
        let timeGreeting = "Malam";

        if (currentHour >= 5 && currentHour < 11) {
            timeGreeting = "Pagi";
        } else if (currentHour >= 11 && currentHour < 15) {
            timeGreeting = "Siang";
        } else if (currentHour >= 15 && currentHour < 18) {
            timeGreeting = "Sore";
        }

        greetingMessage.innerText = `Selamat ${timeGreeting}, ${username}!`;
    }

    // --- 4. TRACKING.HTML (Tracking Pengiriman) ---
    const trackingForm = document.getElementById('trackingForm');
    if (trackingForm) {
        // Protect route
        if (!localStorage.getItem('sitta_username')) {
            window.location.href = 'index.html';
        }

        const trackingResult = document.getElementById('trackingResult');
        const trackingError = document.getElementById('trackingError');
        const timelineContainer = document.getElementById('timelineContainer');

        trackingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const noDO = document.getElementById('noDO').value.trim();
            
            // Mencari di object dataTracking
            const data = dataTracking[noDO];

            if (data) {
                // Manipulasi DOM untuk merender data detail
                document.getElementById('resNama').innerText = data.nama;
                document.getElementById('resNoDO').innerText = data.nomorDO;
                document.getElementById('resPaket').innerText = data.paket;
                document.getElementById('resEkspedisi').innerText = data.ekspedisi;
                document.getElementById('resTgl').innerText = data.tanggalKirim;
                document.getElementById('resStatus').innerText = data.status;

                // Me-loop array perjalanan ke dalam bentuk timeline
                timelineContainer.innerHTML = ''; // Kosongkan dulu
                
                data.perjalanan.forEach(item => {
                    const timelineItem = document.createElement('div');
                    timelineItem.className = 'timeline-item';
                    
                    timelineItem.innerHTML = `
                        <div class="timeline-content">
                            <div class="timeline-time">${item.waktu}</div>
                            <p style="margin-bottom: 0;">${item.keterangan}</p>
                        </div>
                    `;
                    
                    timelineContainer.appendChild(timelineItem);
                });

                trackingResult.style.display = 'block';
                trackingError.style.display = 'none';
            } else {
                trackingResult.style.display = 'none';
                trackingError.style.display = 'block';
            }
        });
    }

    // --- 5. STOK.HTML (Informasi Stok) ---
    const stokContainer = document.getElementById('stokContainer');
    if (stokContainer) {
        // Protect route
        if (!localStorage.getItem('sitta_username')) {
            window.location.href = 'index.html';
        }

        // Render existing stock
        const renderStok = () => {
            stokContainer.innerHTML = '';
            
            // Looping array dataBahanAjar
            dataBahanAjar.forEach((item, index) => {
                const card = document.createElement('div');
                card.className = 'neo-box stok-card';
                card.style.position = 'relative';
                
                card.innerHTML = `
                    <button class="delete-btn" data-index="${index}" style="position: absolute; top: 10px; right: 10px; background: var(--accent-secondary); color: white; border: 2px solid black; border-radius: 4px; padding: 4px 10px; cursor: pointer; font-weight: bold; box-shadow: 2px 2px 0px black;">X</button>
                    <img src="${item.cover}" alt="Cover ${item.namaBarang}" class="stok-image" onerror="this.src='https://via.placeholder.com/400x200/333/fff?text=No+Image'">
                    <div class="stok-details">
                        <span class="stok-badge">${item.jenisBarang}</span>
                        <h3 class="stok-title">${item.namaBarang}</h3>
                        <p style="margin-bottom: 0; font-size: 0.9rem;">Kode: ${item.kodeBarang}</p>
                        <div class="stok-meta">
                            <span>Edisi ${item.edisi}</span>
                            <span style="color: var(--accent-primary);">Stok: ${item.stok}</span>
                        </div>
                    </div>
                `;
                
                stokContainer.appendChild(card);
            });
        };

        renderStok();

        // Handle Delete Action via Event Delegation
        stokContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                const index = e.target.getAttribute('data-index');
                dataBahanAjar.splice(index, 1);
                renderStok();
            }
        });

        // Tambah Stok Dinamis
        const addStokForm = document.getElementById('addStokForm');
        if (addStokForm) {
            addStokForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const inputKode = document.getElementById('inputKode').value;
                const inputNama = document.getElementById('inputNama').value;
                const inputEdisi = document.getElementById('inputEdisi').value;
                const inputStok = document.getElementById('inputStok').value;
                
                let newCover = "https://via.placeholder.com/400x200/333/fff?text=New+Book";
                if (inputKode.toUpperCase() === "BIOL4211" || inputNama.toLowerCase().includes("mikrobiologi")) {
                    newCover = "img/mikrobiologi.jpg";
                }

                // Tambahkan ke array
                dataBahanAjar.push({
                    kodeLokasi: "NEW",
                    kodeBarang: inputKode.toUpperCase(),
                    namaBarang: inputNama,
                    jenisBarang: "BMP", // Default
                    edisi: inputEdisi,
                    stok: parseInt(inputStok),
                    cover: newCover
                });
                
                // Render ulang tabel/grid
                renderStok();
                
                // Reset form
                addStokForm.reset();
                
                // Smooth scroll ke atas daftar
                stokContainer.scrollIntoView({ behavior: 'smooth' });
            });
        }
    }

});
