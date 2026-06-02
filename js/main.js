// Main Application Orchestrator
class IslamicDoorApp {
    constructor() {
        this.door = null;
        this.cameraController = null;
        this.audioManager = null;
        this.gallery = null;
        this.isTransitioning = false;
        
        this.init();
    }

    init() {
        // Show loading screen
        this.simulateLoading();

        // Initialize components
        this.initializeDoor();
        this.initializeAudio();
        this.initializeGallery();
        this.setupEventListeners();

        // Check if door has been opened before
        const doorOpened = localStorage.getItem('doorOpened');
        if (doorOpened === 'true') {
            // Skip door opening, go directly to content
            setTimeout(() => {
                this.skipToContent();
            }, 2500);
        }
    }

    simulateLoading() {
        const loadingScreen = document.getElementById('loading-screen');
        const loadingProgress = document.querySelector('.loading-progress');
        const loadingVerse = document.getElementById('loading-verse');
        
        // Quran verses for loading screen
        const quranVerses = [
            'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
            'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
            'الرَّحْمَٰنِ الرَّحِيمِ',
            'مَالِكِ يَوْمِ الدِّينِ',
            'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ'
        ];
        
        // Display random verse
        const randomVerse = quranVerses[Math.floor(Math.random() * quranVerses.length)];
        loadingVerse.textContent = randomVerse;
        
        // Simulate loading progress
        setTimeout(() => {
            // Hide loading screen
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 2000);
    }

    initializeDoor() {
        const canvasContainer = document.getElementById('canvas-container');
        this.door = new Door(canvasContainer);
        
        // Initialize camera controller with door's camera
        this.cameraController = new CameraController(this.door.getCamera());
    }

    initializeAudio() {
        this.audioManager = new AudioManager();
        this.audioManager.init();
    }

    initializeGallery() {
        this.gallery = new Gallery();
        this.gallery.init('gallery');
    }

    setupEventListeners() {
        // Door click handler
        const canvasContainer = document.getElementById('canvas-container');
        canvasContainer.addEventListener('click', () => this.onDoorClick());
        canvasContainer.style.cursor = 'pointer';

        // Mute toggle
        const muteToggle = document.getElementById('mute-toggle');
        muteToggle.addEventListener('click', () => this.onMuteToggle());

        // Back button
        const backButton = document.getElementById('back-button');
        backButton.addEventListener('click', () => this.onBackClick());
    }

    onDoorClick() {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;

        // Save that door has been opened
        localStorage.setItem('doorOpened', 'true');

        // Play door creak sound
        this.audioManager.playDoorCreak();

        // Play audio
        this.audioManager.play();

        // Open door
        this.door.openDoor();

        // Start camera fly-through
        this.cameraController.flyThrough(() => {
            this.transitionToContent();
        });

        // Hide click hint
        const clickHint = document.querySelector('.click-hint');
        if (clickHint) {
            clickHint.style.opacity = '0';
            setTimeout(() => clickHint.style.display = 'none', 500);
        }
    }

    transitionToContent() {
        // Fade audio to background volume
        this.audioManager.fadeToBackground();

        // Hide welcome screen
        const welcomeScreen = document.getElementById('welcome-screen');
        welcomeScreen.style.transition = 'opacity 1s ease';
        welcomeScreen.style.opacity = '0';

        setTimeout(() => {
            welcomeScreen.style.display = 'none';

            // Show content screen
            const contentScreen = document.getElementById('content-screen');
            contentScreen.classList.remove('hidden');
            contentScreen.classList.add('visible');

            // Animate gallery in
            setTimeout(() => {
                this.gallery.animateIn();
            }, 500);

            this.isTransitioning = false;
        }, 1000);
    }

    skipToContent() {
        // Hide welcome screen immediately
        const welcomeScreen = document.getElementById('welcome-screen');
        welcomeScreen.style.display = 'none';

        // Show content screen
        const contentScreen = document.getElementById('content-screen');
        contentScreen.classList.remove('hidden');
        contentScreen.classList.add('visible');

        // Animate gallery in
        setTimeout(() => {
            this.gallery.animateIn();
        }, 500);

        // Play audio at background volume
        this.audioManager.play();
        this.audioManager.fadeToBackground();
    }

    onMuteToggle() {
        const muteToggle = document.getElementById('mute-toggle');
        const icon = this.audioManager.toggleMute();
        muteToggle.textContent = icon;
    }

    onBackClick() {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;

        // Hide content screen
        const contentScreen = document.getElementById('content-screen');
        contentScreen.style.transition = 'opacity 0.5s ease';
        contentScreen.style.opacity = '0';

        setTimeout(() => {
            contentScreen.classList.remove('visible');
            contentScreen.classList.add('hidden');

            // Show welcome screen
            const welcomeScreen = document.getElementById('welcome-screen');
            welcomeScreen.style.display = 'flex';
            setTimeout(() => {
                welcomeScreen.style.opacity = '1';
            }, 50);

            // Reset door and camera
            this.door.isOpen = false;
            this.door.isAnimating = false;
            this.cameraController.reset();

            // Reset door rotation
            gsap.to(this.door.door.rotation, {
                y: 0,
                duration: 1,
                ease: "power2.inOut"
            });

            // Reset inner light
            gsap.to(this.door.innerLight, {
                intensity: 0,
                duration: 0.5,
                ease: "power2.out"
            });

            // Show click hint
            const clickHint = document.querySelector('.click-hint');
            if (clickHint) {
                clickHint.style.display = 'block';
                setTimeout(() => {
                    clickHint.style.opacity = '1';
                }, 100);
            }

            this.isTransitioning = false;
        }, 500);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    try {
        new IslamicDoorApp();
        console.log('App initialized successfully');
    } catch (error) {
        console.error('Error initializing app:', error);
    }
});
