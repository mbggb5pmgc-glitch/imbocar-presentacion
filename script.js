// REGISTER GSAP PLUGINS
gsap.registerPlugin(ScrollTrigger);

// DATA
const phases = [
    {
        number: 1,
        title: 'DIAGNÓSTICO',
        details: 'Análisis participativo de procesos y oportunidades identificadas',
        video: 'Fase 1/fase-1.mp4'
    },
    {
        number: 2,
        title: 'DISEÑO',
        details: 'Diseño de soluciones específicas y pruebas de concepto',
        video: 'Fase 2/fase-2.mp4'
    },
    {
        number: 3,
        title: 'IMPLEMENTACIÓN',
        details: 'Desarrollo e implementación iterativa de soluciones',
        video: 'Fase 3/fase-3.mp4'
    },
    {
        number: 4,
        title: 'OPTIMIZACIÓN',
        details: 'Refinamiento y escalado basado en datos reales',
        video: 'Fase 4/fase-4.mp4'
    },
    {
        number: 5,
        title: 'TRANSFERENCIA',
        details: 'Capacitación completa y handoff al equipo',
        video: 'Fase 5/fase-5.mp4'
    }
];

const techStack = [
    { name: 'AGENTES LLM', desc: 'Claude 3.5 Sonnet, GPT-4o', image: 'Imagenes\ de\ los\ programas\ AI/Gemini_Generated_Image_12j79112j79112j7.png' },
    { name: 'AUTOMATIZACIÓN', desc: 'Python, FastAPI, RPA', image: 'Imagenes\ de\ los\ programas\ AI/Gemini_Generated_Image_hnldckhnldckhnld.png' },
    { name: 'DATOS', desc: 'PostgreSQL, analytics tiempo real', image: 'Imagenes\ de\ los\ programas\ AI/Gemini_Generated_Image_j51stqj51stqj51s.png' },
    { name: 'MODELOS PRIVADOS', desc: 'LLaMA, fine-tuned custom', image: 'Imagenes\ de\ los\ programas\ AI/Gemini_Generated_Image_mi4q33mi4q33mi4q.png' },
    { name: 'INFRAESTRUCTURA', desc: 'Docker, Kubernetes', image: 'Imagenes\ de\ los\ programas\ AI/Gemini_Generated_Image_pc9ugppc9ugppc9u.png' },
    { name: 'INTERFACES', desc: 'Dashboards avanzados', image: 'Imagenes\ de\ los\ programas\ AI/Gemini_Generated_Image_vj38oovj38oovj38.png' }
];

const metrics = [
    { icon: '✓', title: 'REDUCCIÓN TIEMPO', desc: 'Procesos automáticos' },
    { icon: '✓', title: 'DISMINUCIÓN COSTOS', desc: 'Eliminación gastos' },
    { icon: '✓', title: 'MAYOR EFICIENCIA', desc: 'Procesos optimizados' },
    { icon: '✓', title: 'CONTROL REAL', desc: 'Visibilidad total' },
    { icon: '✓', title: 'ESCALABILIDAD', desc: 'Sin límites recursos' },
    { icon: '✓', title: 'EQUIPO CAPACITADO', desc: 'Autonomía completa' }
];

// POPULATE SECTIONS
function populatePhases() {
    const container = document.getElementById('phasesContainer');
    container.innerHTML = phases.map((phase, idx) => `
        <div class="phase-card" data-phase="${idx}">
            <div class="phase-number">${phase.number}</div>
            <video class="phase-video" autoplay muted loop>
                <source src="${phase.video}" type="video/mp4">
            </video>
            <div class="phase-title">${phase.title}</div>
            <div class="phase-details">${phase.details}</div>
        </div>
    `).join('');

    container.querySelectorAll('.phase-card').forEach((card, idx) => {
        card.addEventListener('click', () => togglePhase(idx, container));
    });
}

function togglePhase(index, container) {
    const card = container.querySelectorAll('.phase-card')[index];
    const isExpanded = card.classList.contains('expanded');

    container.querySelectorAll('.phase-card').forEach(c => c.classList.remove('expanded'));

    if (!isExpanded) {
        card.classList.add('expanded');
        gsap.from(card.querySelector('.phase-details'), {
            duration: 0.5,
            opacity: 0,
            y: -15
        });
    }
}

function populateTech() {
    const container = document.getElementById('techContainer');
    container.innerHTML = techStack.map(tech => `
        <div class="tech-card">
            <div class="tech-logo">
                <img src="${tech.image}" alt="${tech.name}">
            </div>
            <h3>${tech.name}</h3>
            <p>${tech.desc}</p>
        </div>
    `).join('');
}

function populateMetrics() {
    const container = document.getElementById('metricsContainer');
    container.innerHTML = metrics.map(metric => `
        <div class="metric-item">
            <div class="metric-icon">${metric.icon}</div>
            <h3>${metric.title}</h3>
            <p>${metric.desc}</p>
        </div>
    `).join('');
}

// THREE.JS SETUP
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x0a0e27, 0);
document.body.appendChild(renderer.domElement);

camera.position.z = 3;

// LIGHTING
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0x64c8ff, 1.2);
pointLight1.position.set(5, 5, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xff8c42, 0.9);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

// FLOATING PARTICLES
class FloatingParticle {
    constructor() {
        const geometries = [
            new THREE.ConeGeometry(0.15, 0.5, 8),
            new THREE.ConeGeometry(0.12, 0.4, 6),
            new THREE.SphereGeometry(0.15, 8, 8),
            new THREE.TorusGeometry(0.2, 0.05, 8, 8),
            new THREE.ConeGeometry(0.1, 0.45, 4)
        ];

        const colors = [0x64c8ff, 0xff8c42, 0xffffff, 0x4ade80];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        this.mesh = new THREE.Mesh(
            geometries[Math.floor(Math.random() * geometries.length)],
            new THREE.MeshPhongMaterial({
                color: randomColor,
                emissive: randomColor,
                emissiveIntensity: 0.3,
                wireframe: Math.random() > 0.7
            })
        );

        this.mesh.position.set(
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 10
        );

        this.velocity = {
            x: (Math.random() - 0.5) * 0.004,
            y: (Math.random() - 0.5) * 0.004,
            z: (Math.random() - 0.5) * 0.004
        };

        this.rotationSpeed = {
            x: (Math.random() - 0.5) * 0.01,
            y: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01
        };

        scene.add(this.mesh);
    }

    update() {
        this.mesh.position.x += this.velocity.x;
        this.mesh.position.y += this.velocity.y;
        this.mesh.position.z += this.velocity.z;

        this.mesh.rotation.x += this.rotationSpeed.x;
        this.mesh.rotation.y += this.rotationSpeed.y;
        this.mesh.rotation.z += this.rotationSpeed.z;

        if (Math.abs(this.mesh.position.x) > 6) this.velocity.x *= -1;
        if (Math.abs(this.mesh.position.y) > 6) this.velocity.y *= -1;
        if (Math.abs(this.mesh.position.z) > 5) this.velocity.z *= -1;
    }
}

// CREATE STARFIELD
const starsGeometry = new THREE.BufferGeometry();
const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.1,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.8
});

const starsVertices = [];
for (let i = 0; i < 1000; i++) {
    const x = (Math.random() - 0.5) * 100;
    const y = (Math.random() - 0.5) * 100;
    const z = (Math.random() - 0.5) * 100;
    starsVertices.push(x, y, z);
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(starsVertices), 3));
const starField = new THREE.Points(starsGeometry, starsMaterial);
scene.add(starField);

const particles = [];
for (let i = 0; i < 15; i++) {
    particles.push(new FloatingParticle());
}

// SCROLL TRACKING
let scrollProgress = 0;
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = window.scrollY / windowHeight;
});

// WINDOW RESIZE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ANIMATION LOOP
let time = 0;
function animate() {
    requestAnimationFrame(animate);
    time += 1;

    particles.forEach(p => p.update());

    camera.position.y = scrollProgress * 2 - 1;
    camera.position.x = Math.sin(scrollProgress * Math.PI) * 0.6;
    camera.rotation.z = Math.sin(scrollProgress * Math.PI * 2) * 0.1;

    scene.rotation.x = scrollProgress * 0.4;
    scene.rotation.y = time * 0.00004 + scrollProgress * 0.2;

    const lightIntensity = 0.9 + Math.sin(time * 0.006) * 0.4;
    pointLight1.intensity = lightIntensity;

    renderer.render(scene, camera);
}

animate();

// CTA BUTTON
document.querySelector('.cta-button').addEventListener('click', () => {
    const email = 'daniel.segura@arviongroup.com.co';
    const subject = 'Interés en Transformación Digital - Imbocar';
    const body = 'Hola Daniel,%0A%0AEstoy interesado en conocer más sobre la propuesta de transformación digital presentada.%0A%0AQuedó atento.';
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

// HIDE SCROLL HINT
let scrollHintVisible = true;
window.addEventListener('scroll', () => {
    if (scrollHintVisible && window.scrollY > 100) {
        gsap.to('.scroll-hint', { duration: 0.5, opacity: 0, pointerEvents: 'none' });
        scrollHintVisible = false;
    }
});

// GSAP SCROLL ANIMATIONS
window.addEventListener('load', () => {
    gsap.utils.toArray('.section-wrapper').forEach(element => {
        gsap.from(element, {
            opacity: 0,
            y: 80,
            duration: 1,
            scrollTrigger: {
                trigger: element,
                start: 'top center+=150px',
                once: true
            }
        });
    });

    gsap.utils.toArray('.challenge-item').forEach((item, idx) => {
        gsap.from(item, {
            opacity: 0,
            y: 40,
            duration: 0.7,
            delay: idx * 0.12,
            scrollTrigger: {
                trigger: item,
                start: 'top center+=100px',
                once: true
            }
        });
    });

    gsap.utils.toArray('.tech-card').forEach((card, idx) => {
        gsap.from(card, {
            opacity: 0,
            scale: 0.8,
            duration: 0.7,
            delay: idx * 0.1,
            scrollTrigger: {
                trigger: card,
                start: 'top center+=100px',
                once: true
            }
        });
    });

    gsap.utils.toArray('.metric-item').forEach((item, idx) => {
        gsap.from(item, {
            opacity: 0,
            x: idx % 2 === 0 ? -40 : 40,
            duration: 0.7,
            delay: idx * 0.1,
            scrollTrigger: {
                trigger: item,
                start: 'top center+=100px',
                once: true
            }
        });
    });
});

// INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
    populatePhases();
    populateTech();
    populateMetrics();
});

console.log('🚀 IMBOCAR TRANSFORMATION - PRESENTATION ACTIVATED');
