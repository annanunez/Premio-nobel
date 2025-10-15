// Configuração da API
const API_BASE_URL = 'https://api.nobelprize.org/2.1';

// Elementos do DOM
const elements = {
    categoryFilter: document.getElementById('category-filter'),
    yearFilter: document.getElementById('year-filter'),
    searchBtn: document.getElementById('search-btn'),
    clearBtn: document.getElementById('clear-btn'),
    loading: document.getElementById('loading'),
    stats: document.getElementById('stats'),
    results: document.getElementById('results'),
    prizesContainer: document.getElementById('prizes-container'),
    errorMessage: document.getElementById('error-message'),
    errorText: document.getElementById('error-text'),
    totalPrizes: document.getElementById('total-prizes'),
    totalLaureates: document.getElementById('total-laureates'),
    totalCountries: document.getElementById('total-countries')
};

// Mapeamento de categorias
const categoryMap = {
    'phy': 'Physics',
    'che': 'Chemistry',
    'med': 'Physiology or Medicine',
    'lit': 'Literature',
    'pea': 'Peace',
    'eco': 'Economic Sciences'
};

// Mapeamento de categorias em português
const categoryMapPT = {
    'Physics': 'Física',
    'Chemistry': 'Química',
    'Physiology or Medicine': 'Medicina',
    'Medicine': 'Medicina',
    'Literature': 'Literatura',
    'Peace': 'Paz',
    'Economic Sciences': 'Economia'
};

// Ícones para categorias
const categoryIcons = {
    'Physics': '⚛️',
    'Chemistry': '🧪',
    'Physiology or Medicine': '🏥',
    'Medicine': '🏥',
    'Literature': '📚',
    'Peace': '☮️',
    'Economic Sciences': '💰'
};

// Estado da aplicação
let currentData = [];

// Função para mostrar loading
function showLoading() {
    elements.loading.classList.remove('hidden');
    elements.stats.classList.add('hidden');
    elements.prizesContainer.innerHTML = '';
    elements.errorMessage.classList.add('hidden');
}

// Função para esconder loading
function hideLoading() {
    elements.loading.classList.add('hidden');
}

// Função para mostrar erro
function showError(message) {
    elements.errorText.textContent = message;
    elements.errorMessage.classList.remove('hidden');
    elements.stats.classList.add('hidden');
    hideLoading();
}

// Função para esconder erro
function hideError() {
    elements.errorMessage.classList.add('hidden');
}

// Função para buscar prêmios Nobel
async function fetchNobelPrizes(category = '', year = '') {
    try {
        showLoading();
        hideError();

        // Construir URL com parâmetros
        let url = `${API_BASE_URL}/nobelPrizes`;
        const params = new URLSearchParams();

        if (year) {
            params.append('nobelPrizeYear', year);
        }

        if (category) {
            params.append('nobelPrizeCategory', categoryMap[category]);
        }

        if (params.toString()) {
            url += `?${params.toString()}`;
        }

        console.log('Fetching from:', url);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }

        const data = await response.json();
        console.log('Data received:', data);

        if (!data.nobelPrizes || data.nobelPrizes.length === 0) {
            showError('Nenhum prêmio encontrado com os filtros selecionados.');
            return;
        }

        currentData = data.nobelPrizes;
        displayPrizes(currentData);
        updateStats(currentData);
        hideLoading();

    } catch (error) {
        console.error('Erro ao buscar dados:', error);
        showError('Erro ao carregar os dados. Por favor, tente novamente.');
    }
}

// Função para exibir prêmios
function displayPrizes(prizes) {
    elements.prizesContainer.innerHTML = '';

    if (!prizes || prizes.length === 0) {
        elements.prizesContainer.innerHTML = '<p style="text-align: center; color: #95a5a6; font-size: 1.2rem;">Nenhum resultado encontrado.</p>';
        return;
    }

    prizes.forEach(prize => {
        const prizeCard = createPrizeCard(prize);
        elements.prizesContainer.appendChild(prizeCard);
    });
}

// Função para criar card de prêmio
function createPrizeCard(prize) {
    const card = document.createElement('div');
    card.className = 'prize-card';

    const categoryEN = prize.categoryFullName?.en || prize.category?.en || 'Unknown';
    const categoryPT = categoryMapPT[categoryEN] || categoryEN;
    const icon = categoryIcons[categoryEN] || '🏆';
    const year = prize.awardYear || 'N/A';
    
    // Motivação do prêmio
    let motivation = 'Informação não disponível';
    if (prize.topMotivation?.en) {
        motivation = prize.topMotivation.en;
    } else if (prize.laureates && prize.laureates.length > 0 && prize.laureates[0].motivation?.en) {
        motivation = prize.laureates[0].motivation.en;
    }

    // Criar HTML dos laureados
    let laureatesHTML = '';
    if (prize.laureates && prize.laureates.length > 0) {
        laureatesHTML = `
            <div class="laureates-list">
                <h4 class="laureates-title">
                    <span>👤</span>
                    Laureados (${prize.laureates.length})
                </h4>
                ${prize.laureates.map(laureate => createLaureateHTML(laureate)).join('')}
            </div>
        `;
    }

    card.innerHTML = `
        <div class="prize-header">
            <span class="prize-category">${icon} ${categoryPT}</span>
            <span class="prize-year">${year}</span>
        </div>
        <p class="prize-motivation">"${motivation}"</p>
        ${laureatesHTML}
    `;

    return card;
}

// Função para criar HTML de laureado
function createLaureateHTML(laureate) {
    const name = laureate.knownName?.en || laureate.fullName?.en || laureate.orgName?.en || 'Nome não disponível';
    
    let infoHTML = [];
    
    // Data de nascimento
    if (laureate.birth?.date) {
        const birthYear = new Date(laureate.birth.date).getFullYear();
        infoHTML.push(`<span>📅 ${birthYear}</span>`);
    }
    
    // País
    if (laureate.birth?.place?.country?.en) {
        infoHTML.push(`<span>🌍 ${laureate.birth.place.country.en}</span>`);
    } else if (laureate.birth?.place?.countryNow?.en) {
        infoHTML.push(`<span>🌍 ${laureate.birth.place.countryNow.en}</span>`);
    } else if (laureate.orgName?.en) {
        // Para organizações
        if (laureate.headquarters?.country?.en) {
            infoHTML.push(`<span>🌍 ${laureate.headquarters.country.en}</span>`);
        }
    }
    
    // Gênero
    if (laureate.gender) {
        const genderIcon = laureate.gender === 'male' ? '👨' : laureate.gender === 'female' ? '👩' : '👤';
        const genderText = laureate.gender === 'male' ? 'Masculino' : laureate.gender === 'female' ? 'Feminino' : 'Organização';
        infoHTML.push(`<span>${genderIcon} ${genderText}</span>`);
    } else if (laureate.orgName?.en) {
        infoHTML.push(`<span>🏢 Organização</span>`);
    }

    return `
        <div class="laureate-item">
            <div class="laureate-name">${name}</div>
            <div class="laureate-info">
                ${infoHTML.join('')}
            </div>
        </div>
    `;
}

// Função para atualizar estatísticas
function updateStats(prizes) {
    elements.stats.classList.remove('hidden');

    // Total de prêmios
    elements.totalPrizes.textContent = prizes.length;

    // Total de laureados
    let totalLaureates = 0;
    const countries = new Set();

    prizes.forEach(prize => {
        if (prize.laureates) {
            totalLaureates += prize.laureates.length;
            
            prize.laureates.forEach(laureate => {
                // Adicionar países
                if (laureate.birth?.place?.country?.en) {
                    countries.add(laureate.birth.place.country.en);
                } else if (laureate.birth?.place?.countryNow?.en) {
                    countries.add(laureate.birth.place.countryNow.en);
                } else if (laureate.headquarters?.country?.en) {
                    countries.add(laureate.headquarters.country.en);
                }
            });
        }
    });

    elements.totalLaureates.textContent = totalLaureates;
    elements.totalCountries.textContent = countries.size;

    // Animar números
    animateValue(elements.totalPrizes, 0, prizes.length, 1000);
    animateValue(elements.totalLaureates, 0, totalLaureates, 1000);
    animateValue(elements.totalCountries, 0, countries.size, 1000);
}

// Função para animar valores numéricos
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Função para limpar filtros
function clearFilters() {
    elements.categoryFilter.value = '';
    elements.yearFilter.value = '';
    elements.prizesContainer.innerHTML = '';
    elements.stats.classList.add('hidden');
    hideError();
    currentData = [];
}

// Event Listeners
elements.searchBtn.addEventListener('click', () => {
    const category = elements.categoryFilter.value;
    const year = elements.yearFilter.value;
    fetchNobelPrizes(category, year);
});

elements.clearBtn.addEventListener('click', () => {
    clearFilters();
});

// Permitir busca ao pressionar Enter
elements.yearFilter.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.searchBtn.click();
    }
});

elements.categoryFilter.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.searchBtn.click();
    }
});

// Carregar dados iniciais ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    console.log('Aplicação Nobel Prize Explorer carregada!');
    // Carregar os últimos 20 prêmios por padrão
    fetchNobelPrizes('', '2023');
});

// Adicionar mensagem de boas-vindas no console
console.log('%c🏆 Nobel Prize Explorer', 'font-size: 24px; font-weight: bold; color: #1a5490;');
console.log('%cAplicação desenvolvida para explorar os dados da API do Prêmio Nobel', 'font-size: 14px; color: #2980b9;');
console.log('%cAPI: https://api.nobelprize.org/2.1', 'font-size: 12px; color: #95a5a6;');
