// Service Worker para a extensão Chrome
// Este arquivo gerencia eventos de background e sincronização

// Listener para quando a extensão é instalada
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        // Inicializar storage com valores padrão
        chrome.storage.local.set({
            searchHistory: [],
            preferences: {
                portuguesOnly: false,
                theme: 'light'
            }
        });
        
        console.log('Extensão "Pesquisa Google em Português" instalada com sucesso!');
    }
});

// Listener para mensagens do popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'search') {
        // Processar pesquisa
        performSearch(request.query, request.portuguesOnly)
            .then(results => {
                sendResponse({ success: true, results: results });
            })
            .catch(error => {
                sendResponse({ success: false, error: error.message });
            });
        
        // Retornar true para indicar que sendResponse será chamado de forma assíncrona
        return true;
    }
});

// Função para realizar pesquisa
async function performSearch(query, portuguesOnly = false) {
    try {
        const encodedQuery = encodeURIComponent(query);
        const langParam = portuguesOnly ? '&lr=lang_pt' : '';
        
        // Tentar usar diferentes fontes de dados
        const results = await fetchSearchResults(encodedQuery, langParam);
        
        return results;
    } catch (error) {
        console.error('Erro ao pesquisar:', error);
        throw new Error('Não foi possível obter os resultados da pesquisa');
    }
}

// Função para buscar resultados de pesquisa
async function fetchSearchResults(query, langParam) {
    try {
        // Tentar usar a API do SerpAPI (versão demo)
        const response = await fetch(
            `https://serpapi.com/search?q=${query}&hl=pt&gl=br&api_key=demo`,
            { method: 'GET' }
        );

        if (response.ok) {
            const data = await response.json();
            return parseResults(data);
        }
    } catch (error) {
        console.log('SerpAPI não disponível, tentando alternativa...');
    }

    // Fallback: retornar resultados simulados
    return getSimulatedResults(query);
}

// Função para processar resultados da API
function parseResults(data) {
    const results = [];

    if (data.organic_results && Array.isArray(data.organic_results)) {
        data.organic_results.slice(0, 10).forEach(result => {
            results.push({
                title: result.title || 'Sem título',
                url: result.link || '#',
                description: result.snippet || 'Sem descrição disponível'
            });
        });
    }

    return results.length > 0 ? results : getSimulatedResults('');
}

// Função para retornar resultados simulados (fallback)
function getSimulatedResults(query) {
    const results = [
        {
            title: `Pesquisa: "${query}"`,
            url: `https://www.google.com.br/search?q=${encodeURIComponent(query)}`,
            description: 'Clique para ver os resultados completos no Google Brasil'
        },
        {
            title: 'Wikipédia - Enciclopédia Livre',
            url: 'https://pt.wikipedia.org/',
            description: 'Enciclopédia colaborativa em português com informações sobre diversos tópicos'
        },
        {
            title: 'Dicionário Priberam',
            url: 'https://dicionario.priberam.org/',
            description: 'Dicionário online da língua portuguesa com definições e sinônimos'
        }
    ];

    return results;
}

// Função para limpar histórico antigo
function cleanOldSearchHistory() {
    chrome.storage.local.get(['searchHistory'], (result) => {
        let history = result.searchHistory || [];
        
        // Manter apenas as últimas 50 pesquisas
        if (history.length > 50) {
            history = history.slice(0, 50);
            chrome.storage.local.set({ searchHistory: history });
        }
    });
}

// Executar limpeza a cada hora
setInterval(cleanOldSearchHistory, 3600000);
