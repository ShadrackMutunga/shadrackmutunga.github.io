// ============================================
// CERTIFICATE IMAGE CONFIGURATION
// ============================================
const certificateImages = {
    'cert-me': { title: 'Certificate in Monitoring and Evaluation', image: 'certificates/me-cert.jpg', download: '' },
    'cert-pm': { title: 'Certificate in Project Management', image: 'certificates/pm-cert.jpg', download: '' },
    'cert-ai': { title: 'AI Safari - PLP Academy', image: 'certificates/ai-safari.jpg', download: '' },
    'cert-se': { title: 'Software Engineering - PLP Academy', image: 'certificates/software-engineering.jpg', download: '' },
    'cert-bachelors': { title: 'Bachelor of Education Certificate', image: 'certificates/bachelors.jpg', download: 'certificates/bachelors.pdf' },
    'cert-kcse': { title: 'KCSE Certificate', image: 'certificates/kcse.jpg', download: '' },
    'cert-az900': { title: 'Microsoft Azure Fundamentals (AZ-900)', image: 'certificates/az900.jpg', download: '' }
};

function openCertModal(title, certId) {
    const modal = document.getElementById('certModal');
    const modalTitle = document.getElementById('certModalTitle');
    const modalBody = document.getElementById('certModalBody');
    const cert = certificateImages[certId] || { title: title, image: '', download: '' };
    modalTitle.textContent = cert.title;
    if (cert.image) {
        modalBody.innerHTML = `<img src="${cert.image}" alt="${cert.title}" onerror="this.outerHTML='<div class=\\'cert-modal-placeholder\\'><i class=\\'fas fa-exclamation-triangle\\' style=\\'font-size:3rem;color:var(--accent);margin-bottom:1rem\\'></i><p>Image not found. Add the correct file path.</p></div>'">${cert.download ? `<a href="${cert.download}" class="cert-modal-download" download><i class="fas fa-download"></i> Download</a>` : ''}`;
    } else {
        modalBody.innerHTML = `<div class="cert-modal-placeholder"><i class="fas fa-file-certificate"></i><p><strong>${cert.title}</strong></p><p style="font-size:0.85rem;margin-top:0.5rem;">Certificate image will appear here once added.</p>${cert.download ? `<a href="${cert.download}" class="cert-modal-download" download><i class="fas fa-download"></i> Download Certificate</a>` : ''}</div>`;
    }
    modal.classList.add('active'); document.body.style.overflow = 'hidden';
}
function closeCertModal() { document.getElementById('certModal').classList.remove('active'); document.body.style.overflow = ''; }
document.getElementById('certModal').addEventListener('click', function(e) { if (e.target === this) closeCertModal(); });
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeCertModal(); });

// Loading + scroll progress
window.addEventListener('load', () => { setTimeout(() => document.getElementById('loadingScreen').classList.add('hidden'), 1200); });
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => { const t = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight; scrollProgress.style.width = (t / h) * 100 + '%'; });

// Particles
const canvas = document.getElementById('particles-canvas'); const ctx = canvas.getContext('2d'); let particles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas(); window.addEventListener('resize', resizeCanvas);
class Particle {
    constructor() { this.x = Math.random()*canvas.width; this.y = Math.random()*canvas.height; this.size = Math.random()*2+0.5; this.speedX = (Math.random()-0.5)*0.5; this.speedY = (Math.random()-0.5)*0.5; this.opacity = Math.random()*0.5+0.1; }
    update() { this.x += this.speedX; this.y += this.speedY; if (this.x>canvas.width) this.x=0; if (this.x<0) this.x=canvas.width; if (this.y>canvas.height) this.y=0; if (this.y<0) this.y=canvas.height; }
    draw() { ctx.fillStyle = `rgba(29, 158, 117, ${this.opacity})`; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill(); }
}
function initParticles() { particles = []; const c = Math.min(80, Math.floor(canvas.width*canvas.height/15000)); for (let i=0;i<c;i++) particles.push(new Particle()); }
function connectParticles() { for (let a=0;a<particles.length;a++) for (let b=a+1;b<particles.length;b++) { const dx=particles[a].x-particles[b].x, dy=particles[a].y-particles[b].y, d=Math.sqrt(dx*dx+dy*dy); if (d<120) { ctx.strokeStyle=`rgba(29,158,117,${(1-d/120)*0.15})`; ctx.lineWidth=0.5; ctx.beginPath(); ctx.moveTo(particles[a].x,particles[a].y); ctx.lineTo(particles[b].x,particles[b].y); ctx.stroke(); } } }
function animateParticles() { ctx.clearRect(0,0,canvas.width,canvas.height); particles.forEach(p=>{p.update();p.draw();}); connectParticles(); requestAnimationFrame(animateParticles); }
initParticles(); animateParticles();

// Navbar
const navbar = document.getElementById('navbar'), backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => { navbar.classList.toggle('scrolled', window.scrollY>50); backToTop.classList.toggle('visible', window.scrollY>500); });
const hamburger = document.getElementById('hamburger'), navLinks = document.getElementById('navLinks'), navOverlay = document.getElementById('navOverlay');
hamburger.addEventListener('click', () => { hamburger.classList.toggle('active'); navLinks.classList.toggle('open'); navOverlay.classList.toggle('show'); });
navOverlay.addEventListener('click', () => { hamburger.classList.remove('active'); navLinks.classList.remove('open'); navOverlay.classList.remove('show'); });
document.querySelectorAll('.nav-links a').forEach(l => l.addEventListener('click', () => { hamburger.classList.remove('active'); navLinks.classList.remove('open'); navOverlay.classList.remove('show'); }));
const allSections = document.querySelectorAll('section[id], .experience-bg, .education-bg, .achievements-bg, .languages-bg, .performance-bg');
const navLinksAll = document.querySelectorAll('.nav-links a');
function highlightNav() { let cur=''; allSections.forEach(s=>{ if (window.scrollY >= s.offsetTop-120) cur=s.getAttribute('id'); }); navLinksAll.forEach(l=>l.classList.toggle('active', l.getAttribute('href')==='#'+cur)); }
window.addEventListener('scroll', highlightNav);

// Fade-in animations
const observer = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if (e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target);} }); }, { threshold:0.1, rootMargin:'0px 0px -50px 0px' });
document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));

// Counters
function animateCounter(el, target, prefix='', suffix='') { let cur=0; const inc=target/125; const t=setInterval(()=>{ cur+=inc; if(cur>=target){cur=target;clearInterval(t);} el.textContent=prefix+Math.floor(cur).toLocaleString()+suffix; },16); }
const achObs = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ animateCounter(e.target, parseInt(e.target.dataset.target), e.target.dataset.prefix||'', e.target.dataset.suffix||''); achObs.unobserve(e.target);} }); }, { threshold:0.5 });
document.querySelectorAll('.achievement-number[data-target]').forEach(el=>achObs.observe(el));

// Performance Charts
function initPerformanceCharts() {
    new Chart(document.getElementById('clientsChart'), { type:'bar', data:{ labels:['Liberia','Rwanda','Namibia','Ethiopia'], datasets:[{ label:'Participants', data:[12,10,22,10], backgroundColor:['rgba(29,158,117,0.9)','rgba(29,158,117,0.75)','rgba(29,158,117,1)','rgba(29,158,117,0.6)'], borderColor:'rgba(29,158,117,1)', borderWidth:1, borderRadius:8 }] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{ y:{beginAtZero:true, grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#b0b8c8', stepSize:5}}, x:{grid:{display:false}, ticks:{color:'#b0b8c8'}} }, animation:{duration:2000, easing:'easeOutQuart'} } });
    new Chart(document.getElementById('revenueChart'), { type:'bar', data:{ labels:['Leadership Training','Digital Skills','Business Dev Bootcamp','Trade Workshop','CRM & Analytics','AI for Business'], datasets:[{ label:'Revenue ($)', data:[4500,6200,8900,5400,3200,1800], backgroundColor:'rgba(29,158,117,0.7)', borderColor:'rgba(29,158,117,1)', borderWidth:1, borderRadius:6 }] }, options:{ responsive:true, maintainAspectRatio:false, indexAxis:'y', plugins:{legend:{display:false}}, scales:{ x:{beginAtZero:true, grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#b0b8c8', callback:v=>'$'+v.toLocaleString()}}, y:{grid:{display:false}, ticks:{color:'#b0b8c8', font:{size:11}}} }, animation:{duration:2000, easing:'easeOutQuart'} } });
    new Chart(document.getElementById('targetChart'), { type:'bar', data:{ labels:['Liberia','Rwanda','Namibia','Ethiopia'], datasets:[{label:'Target',data:[10,10,10,10],backgroundColor:'rgba(255,193,7,0.3)',borderColor:'rgba(255,193,7,0.8)',borderWidth:1,borderRadius:6},{label:'Actual',data:[12,10,22,10],backgroundColor:'rgba(29,158,117,0.8)',borderColor:'rgba(29,158,117,1)',borderWidth:1,borderRadius:6}] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{legend:{labels:{color:'#b0b8c8',padding:20}}}, scales:{ y:{beginAtZero:true, grid:{color:'rgba(255,255,255,0.05)'}, ticks:{color:'#b0b8c8', stepSize:5}}, x:{grid:{display:false}, ticks:{color:'#b0b8c8'}} }, animation:{duration:2000, easing:'easeOutQuart'} } });
    new Chart(document.getElementById('revenuePieChart'), { type:'doughnut', data:{ labels:['Leadership Training','Digital Skills','Business Dev Bootcamp','Trade Workshop','CRM & Analytics','AI for Business'], datasets:[{ data:[4500,6200,8900,5400,3200,1800], backgroundColor:['rgba(29,158,117,1)','rgba(29,158,117,0.85)','rgba(29,158,117,0.7)','rgba(29,158,117,0.55)','rgba(29,158,117,0.4)','rgba(29,158,117,0.25)'], borderColor:'#16243A', borderWidth:2 }] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{position:'right', labels:{color:'#b0b8c8',padding:12,font:{size:11}}}, tooltip:{callbacks:{label:function(ctx){const total=ctx.dataset.data.reduce((a,b)=>a+b,0); return ctx.label+': $'+ctx.parsed.toLocaleString()+' ('+((ctx.parsed/total)*100).toFixed(1)+'%)';}}} }, animation:{animateRotate:true, duration:2000, easing:'easeOutQuart'} } });
}
const perfSection = document.getElementById('performance');
if (perfSection) { const chartObs = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ initPerformanceCharts(); chartObs.unobserve(e.target);} }); }, {threshold:0.2}); chartObs.observe(perfSection); }

// Contact Form (EmailJS)
const contactForm = document.getElementById('contactForm'); const submitBtn = document.getElementById('submitBtn'); const formSuccess = document.getElementById('formSuccess');
emailjs.init('wZid316HCl-QFs8kI');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); submitBtn.disabled = true; submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    const templateParams = { name: document.getElementById('name').value, email: document.getElementById('email').value, title: document.getElementById('subject').value, message: document.getElementById('message').value };
    emailjs.send('service_ttxx7fr', 'template_ytz7oqo', templateParams)
        .then(function() { contactForm.style.display='none'; formSuccess.classList.add('show'); submitBtn.disabled=false; submitBtn.innerHTML='<i class="fas fa-paper-plane"></i> Send Message'; },
        function(error) { alert('Failed to send message. Please try again.'); submitBtn.disabled=false; submitBtn.innerHTML='<i class="fas fa-paper-plane"></i> Send Message'; });
});

// Auto-fill contact form from URL parameters
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('name')) document.getElementById('name').value = decodeURIComponent(params.get('name'));
    if (params.has('email')) document.getElementById('email').value = decodeURIComponent(params.get('email'));
    if (params.has('subject')) document.getElementById('subject').value = decodeURIComponent(params.get('subject'));
    if (params.has('message')) document.getElementById('message').value = decodeURIComponent(params.get('message'));
});