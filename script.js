const faders = document.querySelectorAll('.fade-in-up');
        const appearOptions = { threshold: 0.1 };
        const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            });
        }, appearOptions);
        faders.forEach(fader => appearOnScroll.observe(fader));

        // --- LOGIKA NAVBAR HILANG SAAT SCROLL ---
        const navbar = document.querySelector('header');
        let lastScrollTop = 0;
        const navbarHeight = navbar.offsetHeight;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > navbarHeight) {
                // Scroll Down -> Sembunyikan Navbar
                navbar.classList.add('navbar-hidden');
            } else {
                // Scroll Up -> Tampilkan Navbar
                navbar.classList.remove('navbar-hidden');
            }
            
            // Efek bayangan saat tidak di paling atas
            if (scrollTop > 50) {
                navbar.classList.add('shadow-xl');
            } else {
                navbar.classList.remove('shadow-xl');
            }

            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // Untuk mobile atau scroll negatif
        });

        function showModal(message) {
            let modal = document.getElementById('custom-modal');
            if (!modal) {
                modal = document.createElement('div');
                modal.id = 'custom-modal';
                modal.className = 'fixed inset-0 z-[100] bg-black/70 flex items-center justify-center transition-opacity duration-300 opacity-0 pointer-events-none';
                modal.innerHTML = `
                    <div class="bg-card p-6 rounded-xl shadow-2xl max-w-sm mx-4 transform scale-95 transition-transform duration-300">
                        <p class="text-white text-lg mb-4">${message}</p>
                        <button onclick="document.getElementById('custom-modal').classList.add('opacity-0', 'pointer-events-none'); document.getElementById('custom-modal').classList.remove('opacity-100')" 
                                class="w-full px-4 py-2 bg-accent text-[#010D18] font-bold rounded-lg hover:bg-opacity-80">
                            Close
                        </button>
                    </div>
                `;
                document.body.appendChild(modal);
            } else {
                modal.querySelector('p').innerText = message;
            }
            setTimeout(() => {
                modal.classList.add('opacity-100');
                modal.classList.remove('opacity-0', 'pointer-events-none');
                modal.querySelector('div').classList.add('scale-100');
                modal.querySelector('div').classList.remove('scale-95');
            }, 10);
        }

        document.querySelectorAll('.gallery-overlay').forEach(overlay => {
            overlay.setAttribute('onclick', overlay.getAttribute('onclick').replace('alert(', 'showModal('));
        });