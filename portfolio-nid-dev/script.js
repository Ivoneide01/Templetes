// Animações e interatividade do portfólio

// Função para adicionar animação de entrada aos cards quando visíveis
const observeCards = () => {
    const cards = document.querySelectorAll('.template-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        observer.observe(card);
    });
};

// Função para adicionar efeito de partículas no hero
const createParticles = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // Criar container de partículas
    const particlesContainer = document.createElement('div');
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
    `;
    
    hero.appendChild(particlesContainer);
    
    // Criar partículas
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s infinite ease-in-out;
        `;
        particlesContainer.appendChild(particle);
    }
    
    // Adicionar animação de flutuação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
            }
            50% {
                transform: translateY(-20px) translateX(20px);
            }
        }
    `;
    document.head.appendChild(style);
};

// Função para smooth scroll
const initSmoothScroll = () => {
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
};

// Função para adicionar efeito de hover nos botões
const initButtonEffects = () => {
    const buttons = document.querySelectorAll('.btn-whatsapp');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('click', function(e) {
            // Criar efeito de ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Adicionar animação de ripple
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
};

// Função para adicionar contador de visualizações (simulado)
const addViewCounter = () => {
    const footer = document.querySelector('.footer');
    if (!footer) return;
    
    const counter = document.createElement('p');
    const views = Math.floor(Math.random() * 1000) + 500;
    counter.textContent = `👁️ ${views} visualizações`;
    counter.style.cssText = `
        color: var(--color-secondary);
        font-size: 0.9rem;
        margin-top: 1rem;
    `;
    footer.querySelector('.container').appendChild(counter);
};

// Função para adicionar efeito de parallax no header
const initParallax = () => {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
};

// Função para adicionar loading inicial
const initPageLoad = () => {
    document.body.style.opacity = '0';
    window.addEventListener('load', () => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    });
};

// Inicializar todas as funções quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    observeCards();
    createParticles();
    initSmoothScroll();
    initButtonEffects();
    addViewCounter();
    initParallax();
    initPageLoad();
    
    console.log('🎨 Portfólio Nid Dev carregado com sucesso!');
});

// Adicionar mensagem de boas-vindas no console
console.log('%c Bem-vindo ao Portfólio Nid Dev! ', 'background: #ff1493; color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Desenvolvido com ❤️ usando HTML, CSS e JavaScript puro ', 'background: #000; color: #ff69b4; font-size: 14px; padding: 5px;');
