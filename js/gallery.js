// Gallery Module with Staggered Fade-in Animation
class Gallery {
    constructor() {
        this.galleryContainer = null;
        this.galleryItems = [
            {
                type: 'link',
                page: 'quran-reader.html',
                src: '', // Will use placeholder
                title: 'القرآن الكريم',
                description: 'اقرأ المصحف بتجربة سلسة'
            },
            {
                type: 'link',
                page: 'duas.html',
                src: '', // Will use placeholder
                title: 'الأدعية',
                description: 'أدعية من القرآن والسنة'
            },
            {
                type: 'link',
                page: 'athkar.html',
                src: '', // Will use placeholder
                title: 'الأذكار',
                description: 'ذكر الله يطمئن القلوب'
            },
            {
                type: 'link',
                page: 'prayer.html',
                src: '', // Will use placeholder
                title: 'الصلاة',
                description: 'عماد الدين'
            },
            {
                type: 'link',
                page: 'tasbih.html',
                src: '', // Will use placeholder
                title: 'السبحة الإلكترونية',
                description: 'اذكر الله بسهولة'
            },
            {
                type: 'link',
                page: 'qibla.html',
                src: '', // Will use placeholder
                title: 'اتجاه القبلة',
                description: 'حدد اتجاه الكعبة'
            },
            {
                type: 'link',
                page: 'asma-allah.html',
                src: '', // Will use placeholder
                title: 'أسماء الله الحسنى',
                description: 'تعرف على أسماء الله'
            },
            {
                type: 'link',
                page: 'calendar.html',
                src: '', // Will use placeholder
                title: 'التقويم الهجري',
                description: 'التقويم الإسلامي الشامل'
            },
            {
                type: 'link',
                page: 'zakat.html',
                src: '', // Will use placeholder
                title: 'حاسبة الزكاة',
                description: 'احسب زكاتك بدقة'
            },
            {
                type: 'link',
                page: 'nawawi-40.html',
                src: '', // Will use placeholder
                title: 'الأربعون النووية',
                description: 'الأحاديث النبوية الجامعة'
            },
            {
                type: 'link',
                page: 'prayer-guide.html',
                src: '', // Will use placeholder
                title: 'صفة الصلاة',
                description: 'تعلم كيفية الصلاة'
            },
            {
                type: 'link',
                page: 'prophet-biography.html',
                src: '', // Will use placeholder
                title: 'سيرة النبي',
                description: 'رحلة النور والهداية'
            },
            {
                type: 'link',
                page: 'prophet-stories.html',
                src: '', // Will use placeholder
                title: 'قصص الانبياء',
                description: 'عبر وحكم من حياة الأنبياء'
            },
            {
                type: 'link',
                page: 'routine-tracker.html',
                src: '', // Will use placeholder
                title: 'متتبع الروتين',
                description: 'تابع عباداتك اليومية'
            },
            {
                type: 'link',
                page: 'aqeedah.html',
                src: '', // Will use placeholder
                title: 'العقيدة الإسلامية',
                description: 'أركان الإيمان وأصول الدين'
            },
            {
                type: 'link',
                page: 'prophet-names.html',
                src: '', // Will use placeholder
                title: 'اسماء الانبياء',
                description: 'تعرف على أنبياء الله'
            },
            {
                type: 'link',
                page: 'islamic-art.html',
                src: '', // Will use placeholder
                title: 'الفن الإسلامي',
                description: 'جمال الإبداع'
            }
        ];
    }

    init(containerId) {
        this.galleryContainer = document.getElementById(containerId);
        if (!this.galleryContainer) {
            console.error('Gallery container not found');
            return;
        }

        this.renderGallery();
    }

    renderGallery() {
        this.galleryContainer.innerHTML = '';

        this.galleryItems.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.dataset.index = index;

            let mediaElement;
            if (item.type === 'image' || item.type === 'link') {
                mediaElement = document.createElement('img');
                // Use placeholder directly for now
                mediaElement.src = this.createPlaceholder(item.title);
                mediaElement.alt = item.title;
            } else if (item.type === 'video') {
                mediaElement = document.createElement('video');
                mediaElement.src = item.src;
                mediaElement.controls = true;
                mediaElement.muted = true;
                mediaElement.onerror = () => {
                    // Use placeholder if video fails to load
                    mediaElement.poster = this.createPlaceholder(item.title);
                };
            }

            const caption = document.createElement('div');
            caption.className = 'caption';
            caption.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            `;

            galleryItem.appendChild(mediaElement);
            galleryItem.appendChild(caption);
            
            // Add click event for navigation
            galleryItem.addEventListener('click', () => this.navigateToPage(item));
            
            this.galleryContainer.appendChild(galleryItem);
        });
    }

    navigateToPage(item) {
        if (item.type === 'link' && item.page) {
            window.location.href = item.page;
        }
    }

    openLightbox(item) {
        // Create lightbox if it doesn't exist
        let lightbox = document.getElementById('lightbox');
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.id = 'lightbox';
            lightbox.className = 'lightbox';
            document.body.appendChild(lightbox);
        }

        // Set content
        let content;
        if (item.type === 'image') {
            content = `<img src="${item.src}" alt="${item.title}">`;
        } else if (item.type === 'video') {
            content = `<video src="${item.src}" controls autoplay muted></video>`;
        }

        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close">&times;</button>
                ${content}
                <div class="lightbox-caption">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `;

        // Show lightbox
        lightbox.classList.add('active');

        // Add close event
        lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });

        // Close on escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                lightbox.classList.remove('active');
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    createPlaceholder(text) {
        // Create a canvas-based placeholder
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');

        // Background
        ctx.fillStyle = '#1a5c2a';
        ctx.fillRect(0, 0, 400, 300);

        // Islamic pattern
        ctx.strokeStyle = '#C9A84C';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI) / 4;
            ctx.moveTo(200, 150);
            ctx.lineTo(200 + Math.cos(angle) * 100, 150 + Math.sin(angle) * 100);
        }
        ctx.stroke();

        // Text
        ctx.fillStyle = '#C9A84C';
        ctx.font = '24px Amiri, serif';
        ctx.textAlign = 'center';
        ctx.fillText(text, 200, 280);

        return canvas.toDataURL();
    }

    animateIn() {
        const items = this.galleryContainer.querySelectorAll('.gallery-item');
        
        // Staggered fade-in animation
        gsap.to(items, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            onStart: () => {
                items.forEach(item => item.classList.add('visible'));
            }
        });
    }

    hide() {
        const items = this.galleryContainer.querySelectorAll('.gallery-item');
        
        gsap.to(items, {
            opacity: 0,
            y: 30,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.in",
            onComplete: () => {
                items.forEach(item => item.classList.remove('visible'));
            }
        });
    }
}

// Make Gallery available globally
window.Gallery = Gallery;
