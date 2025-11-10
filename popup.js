// Elementos do DOM
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('resultsContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const portuguesOnlyCheckbox = document.getElementById('portuguesOnly');

// Variáveis globais
let currentResults = [];

// Event Listeners
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Função principal de pesquisa
async function performSearch() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showError('Por favor, digite algo para pesquisar');
        return;
    }

    showLoading(true);
    hideError();

    try {
        const results = await searchGoogle(query);
        displayResults(results);
        saveSearchHistory(query);
    } catch (error) {
        console.error('Erro na pesquisa:', error);
        showError('Erro ao pesquisar. Tente novamente.');
    } finally {
        showLoading(false);
    }
}

// Função para pesquisar no Google usando Custom Search API
async function searchGoogle(query) {
    try {
        // Usando a API de busca do Google através de um proxy
        // Para uma solução mais robusta, você pode usar a Google Custom Search API
        const encodedQuery = encodeURIComponent(query);
        const lang = portuguesOnlyCheckbox.checked ? '&lr=lang_pt' : '';
        
        // Construir URL de pesquisa
        const searchUrl = `https://www.google.com/search?q=${encodedQuery}${lang}&hl=pt-BR`;
        
        // Usar fetch para obter os resultados
        const response = await fetch(`https://api.search.brave.com/res/v1/web/search?q=${encodedQuery}&count=10&safesearch=moderate`, {
            headers: {
                'Accept': 'application/json'
            }
        }).catch(() => null);

        // Se a API do Brave não funcionar, usar método alternativo
        if (!response || !response.ok) {
            return await getGoogleSearchResults(query);
        }

        const data = await response.json();
        return parseSearchResults(data);

    } catch (error) {
        console.error('Erro ao pesquisar:', error);
        return await getGoogleSearchResults(query);
    }
}

// Função alternativa para obter resultados do Google
async function getGoogleSearchResults(query) {
    try {
        const encodedQuery = encodeURIComponent(query);
        const lang = portuguesOnlyCheckbox.checked ? '&lr=lang_pt' : '';
        
        // Usar a API do SerpAPI (alternativa gratuita)
        const apiKey = 'demo'; // Usar versão demo para testes
        const url = `https://serpapi.com/search?q=${encodedQuery}&hl=pt&gl=br&api_key=${apiKey}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            // Se não conseguir usar API, retornar resultados simulados
            return getSimulatedResults(query);
        }

        const data = await response.json();
        return parseSearchResults(data);

    } catch (error) {
        console.error('Erro ao buscar resultados:', error);
        return getSimulatedResults(query);
    }
}

// Função para simular resultados (fallback)
function getSimulatedResults(query) {
    const results = [
        {
            title: `Resultados para "${query}"`,
            url: `https://www.google.com.br/search?q=${encodeURIComponent(query)}`,
            description: 'Clique para ver os resultados completos no Google'
        },
        {
            title: 'Pesquisa em Português',
            url: 'https://www.google.com.br',
            description: 'Acesse o Google Brasil para pesquisas em português'
        }
    ];

    return results;
}

// Função para processar resultados da API
function parseSearchResults(data) {
    const results = [];

    if (data.organic_results) {
        // Formato SerpAPI
        data.organic_results.slice(0, 10).forEach(result => {
            results.push({
                title: result.title || 'Sem título',
                url: result.link || '#',
                description: result.snippet || 'Sem descrição disponível'
            });
        });
    } else if (data.results) {
        // Formato Brave Search
        data.results.slice(0, 10).forEach(result => {
            results.push({
                title: result.title || 'Sem título',
                url: result.url || '#',
                description: result.description || 'Sem descrição disponível'
            });
        });
    } else if (data.web) {
        // Formato alternativo
        data.web.slice(0, 10).forEach(result => {
            results.push({
                title: result.title || 'Sem título',
                url: result.url || '#',
                description: result.description || 'Sem descrição disponível'
            });
        });
    }

    return results.length > 0 ? results : getSimulatedResults('');
}

// Função para exibir resultados
function displayResults(results) {
    resultsContainer.innerHTML = '';
    currentResults = results;

    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div class="empty-state">
                <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <p>Nenhum resultado encontrado</p>
            </div>
        `;
        return;
    }

    results.forEach((result, index) => {
        const resultElement = createResultElement(result, index);
        resultsContainer.appendChild(resultElement);
    });
}

// Função para criar elemento de resultado
function createResultElement(result, index) {
    const div = document.createElement('div');
    div.className = 'result-item';
    div.innerHTML = `
        <div class="result-title">${escapeHtml(result.title)}</div>
        <div class="result-url">${escapeHtml(result.url)}</div>
        <div class="result-description">${escapeHtml(result.description)}</div>
    `;
    
    div.addEventListener('click', () => {
        chrome.tabs.create({ url: result.url });
    });

    return div;
}

// Função para escapar HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Função para mostrar carregamento
function showLoading(show) {
    loadingSpinner.style.display = show ? 'flex' : 'none';
}

// Função para mostrar erro
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

// Função para ocultar erro
function hideError() {
    errorMessage.style.display = 'none';
}

// Função para salvar histórico de pesquisa
function saveSearchHistory(query) {
    chrome.storage.local.get(['searchHistory'], (result) => {
        let history = result.searchHistory || [];
        
        // Remover duplicatas
        history = history.filter(item => item !== query);
        
        // Adicionar nova pesquisa no início
        history.unshift(query);
        
        // Manter apenas as últimas 50 pesquisas
        history = history.slice(0, 50);
        
        chrome.storage.local.set({ searchHistory: history });
    });
}

// Focar no input ao abrir a extensão
document.addEventListener('DOMContentLoaded', () => {
    searchInput.focus();
});
