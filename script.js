// Timer countdown
function startTimer() {
    let hours = 24;
    let minutes = 0;
    let seconds = 0;

    const timer = setInterval(() => {
        if (seconds > 0) {
            seconds--;
        } else if (minutes > 0) {
            minutes--;
            seconds = 59;
        } else if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
        } else {
            clearInterval(timer);
            // Reset timer when it reaches zero
            hours = 24;
            minutes = 0;
            seconds = 0;
        }

        // Update display
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }, 1000);
}

// Smooth scroll to form (kept for compatibility)
function scrollToForm() {
    // This function is kept for compatibility but buttons now redirect to payment
    console.log('Redirecting to payment page...');
}

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const nome = formData.get('nome');
            const email = formData.get('email');
            const telefone = formData.get('telefone');
            const objetivo = formData.get('objetivo');
            
            // Basic validation
            if (!nome || !email || !telefone || !objetivo) {
                showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Por favor, insira um e-mail válido.', 'error');
                return;
            }
            
            // Phone validation (basic Brazilian format)
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(telefone) || telefone.length < 10) {
                showNotification('Por favor, insira um número de telefone válido.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Formulário enviado com sucesso! Entraremos em contato em breve.', 'success');
            
            // Reset form
            form.reset();
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Start timer
    startTimer();
    
    // Add scroll effects
    addScrollEffects();
});

// Show notification
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#059669' : '#dc2626'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add scroll effects
function addScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.metodo-card, .testimonial, .credential');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        margin-left: auto;
        opacity: 0.7;
        transition: opacity 0.3s ease;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
    
    .notification i {
        font-size: 1.2rem;
    }
`;

document.head.appendChild(notificationStyles);

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(15, 23, 42, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.background = 'rgba(15, 23, 42, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.4)';
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for buttons
document.querySelectorAll('.btn-primary, .btn-card').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.classList.contains('loading')) {
            this.classList.add('loading');
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
            
            // Remove loading state after 2 seconds
            setTimeout(() => {
                this.classList.remove('loading');
                if (this.classList.contains('btn-primary')) {
                    this.innerHTML = '<i class="fas fa-rocket"></i> Quero Começar Agora';
                } else {
                    this.innerHTML = 'Garantir Minha Vaga';
                }
            }, 2000);
        }
    });
});

// Add CSS for loading state
const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
    .btn-primary.loading,
    .btn-card.loading {
        pointer-events: none;
        opacity: 0.8;
    }
    
    .fa-spinner {
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;

document.head.appendChild(loadingStyles);

// Animate Numbers Function
function animateNumbers() {
    const numberElements = document.querySelectorAll('.stat-number[data-target]');
    
    // Encontrar os elementos de alunos e faturamento
    const alunosElement = document.querySelector('.stat-number[data-target="50000"]');
    const faturamentoElement = document.querySelector('.stat-number[data-target="4.8"]');
    const sidebarAlunos = document.getElementById('sidebar-alunos');
    
    if (alunosElement && faturamentoElement) {
        let alunosAtuais = 47989;
        let faturamentoAtual = 4.655; // R$ 4.655M (47.989 * R$ 97 / 1.000.000)
        
        // Timer a cada 24 segundos (24000ms)
        const stepTime = 24000;
        
        const timer = setInterval(() => {
            // Aumenta 1 aluno
            alunosAtuais += 1;
            
            // Aumenta R$ 97 para cada aluno (convertido para milhões)
            faturamentoAtual += 0.000097; // R$ 97 = 0.000097M
            
            // Atualiza o display principal
            alunosElement.textContent = alunosAtuais.toLocaleString();
            faturamentoElement.textContent = `R$ ${faturamentoAtual.toFixed(2)}M`;
            
            // Atualiza a sidebar simultaneamente
            if (sidebarAlunos) {
                sidebarAlunos.textContent = alunosAtuais.toLocaleString();
            }
            
            // Atualiza o progresso da sidebar
            updateSidebarProgress(alunosAtuais);
            
            // Para quando chegar ao objetivo
            if (alunosAtuais >= 50000) {
                clearInterval(timer);
                alunosElement.textContent = "50,000+";
                faturamentoElement.textContent = "R$ 4.80M+";
                if (sidebarAlunos) {
                    sidebarAlunos.textContent = "50,000+";
                }
                updateSidebarProgress(50000);
            }
        }, stepTime);
    }
}

// Trigger animation when page loads
window.addEventListener('load', function() {
    // Small delay to ensure smooth animation
    setTimeout(animateNumbers, 500);
});

// Trigger animation when element comes into view (Intersection Observer)
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe the hero section
const heroSection = document.querySelector('.hero');
if (heroSection) {
    observer.observe(heroSection);
}

// Sidebar Interativa Functions
function initSidebar() {
    // Atualizar estatísticas da sidebar
    updateSidebarStats();
    
    // Atualizar progresso da barra
    updateSidebarProgress();
    
    // Scroll progress bar
    updateScrollProgress();
}

function updateSidebarStats() {
    const sidebarAlunos = document.getElementById('sidebar-alunos');
    if (sidebarAlunos) {
        // Sincronizar com as estatísticas principais
        const mainAlunos = document.querySelector('.stat-number[data-target="50000"]');
        if (mainAlunos) {
            sidebarAlunos.textContent = mainAlunos.textContent;
        } else {
            // Se não encontrar o elemento principal, usar o valor inicial
            sidebarAlunos.textContent = "47,989";
        }
    }
}

function updateSidebarProgress(currentAlunos = 47989) {
    const progressFill = document.getElementById('sidebar-progress');
    if (progressFill) {
        // Calcular progresso baseado nos alunos atuais vs objetivo
        const targetAlunos = 50000;
        const progress = (currentAlunos / targetAlunos) * 100;
        progressFill.style.width = `${progress}%`;
    }
}

function updateScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.offsetHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = `${scrollPercent}%`;
        });
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Sidebar hover effects
function initSidebarHover() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.addEventListener('mouseenter', () => {
            sidebar.style.transform = 'translateY(-50%) translateX(0)';
        });
        
        sidebar.addEventListener('mouseleave', () => {
            sidebar.style.transform = 'translateY(-50%) translateX(0)';
        });
    }
}

// Initialize sidebar when page loads
window.addEventListener('load', function() {
    initSidebar();
    initSidebarHover();
    initFloatingParticles();
});

// Sistema de Partículas Flutuantes
function initFloatingParticles() {
    const particlesContainer = document.getElementById('floatingParticles');
    if (!particlesContainer) return;
    
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
    
    // Criar novas partículas periodicamente
    setInterval(() => {
        if (particlesContainer.children.length < particleCount) {
            createParticle(particlesContainer);
        }
    }, 3000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Posição inicial aleatória
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
    
    container.appendChild(particle);
    
    // Remover partícula após a animação
    setTimeout(() => {
        if (particle.parentElement) {
            particle.remove();
        }
    }, 10000);
}
