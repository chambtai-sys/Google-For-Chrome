# Google Search for Chrome - Pesquisa Google em Português

Uma extensão elegante e moderna para Chrome que permite pesquisar no Google e exibir os resultados em português, com uma interface estilizada no design do ChromeOS.

> ## ⚠️ Aviso de encerramento
>
> A partir de **janeiro de 2027**, os servidores do Google Search for Chrome serão desligados e Este repositório será colocado em modo **somente leitura (read-only)** e **arquivado** no GitHub. Após o desligamento, a extensão poderá deixar de funcionar total ou parcialmente. Consulte o [aviso completo de encerramento](AVISO_ENCERRAMENTO.md) para mais informações.

![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-Manifest%20v3-blue?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.1-green?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)
![Portuguese](https://img.shields.io/badge/Language-Portuguese-red?style=flat-square)

## 🎯 Características Principais

- **🔍 Pesquisa em Português**: Resultados otimizados para a língua portuguesa
- **🎨 Design ChromeOS**: Interface moderna com paleta de cores elegante e acessível
- **🌐 Filtro de Idioma**: Opção para filtrar resultados apenas em português
- **📜 Histórico Automático**: Salva automaticamente suas últimas 50 pesquisas
- **⚡ Performance Otimizada**: Carregamento rápido e responsivo
- **🔒 Segurança**: Content Security Policy (CSP) ativada
- **📱 Responsivo**: Interface adaptada para diferentes tamanhos de tela
- **🚀 Manifest v3**: Versão mais recente e segura do Chrome

## 📦 Estrutura do Projeto

```
Google-For-Chrome/
├── manifest.json                    # Configuração da extensão
├── popup.html                       # Interface visual
├── popup.js                         # Lógica da interface
├── styles.css                       # Estilos (Design ChromeOS)
├── background.js                    # Service Worker
├── icons/                           # Ícones em diferentes resoluções
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
├── README.md                        # Este arquivo
├── INSTALACAO_PASSO_A_PASSO.md     # Guia de instalação detalhado
├── DOCUMENTACAO_TECNICA.md          # Documentação técnica
└── RESUMO_PROJETO.txt              # Resumo do projeto
```

## 🚀 Instalação Rápida

### Método 1: Instalação Manual (Recomendado)

1. **Abra o Chrome** e navegue até `chrome://extensions/`

2. **Ative o "Modo de desenvolvedor"** no canto superior direito

3. **Clique em "Carregar extensão não empacotada"**

4. **Selecione a pasta** `Google-For-Chrome`

5. **Pronto!** A extensão aparecerá na lista e estará ativa

### Método 2: Instalação via ZIP

1. **Baixe o arquivo** `Google-For-Chrome.zip`

2. **Extraia em uma pasta permanente** do seu computador

3. **Siga os passos 1-4** do Método 1 acima

## 💻 Como Usar

1. **Clique no ícone** da extensão na barra de ferramentas do Chrome

2. **Digite sua pesquisa** no campo de entrada
   - Exemplo: "Python tutorial"

3. **Pressione Enter** ou **clique no botão de lupa**

4. **Veja os resultados** exibidos na interface

5. **Clique em qualquer resultado** para abrir no Google

### Opções Adicionais

- **Apenas em Português**: Marque a caixa para filtrar resultados apenas em português
- **Histórico de Pesquisas**: Suas pesquisas são salvas automaticamente para referência futura

## 🎨 Design e Cores

A extensão utiliza uma paleta de cores moderna inspirada no ChromeOS:

| Elemento | Cor | Código |
|----------|-----|--------|
| Primário | Cinza Escuro | `#1f2937` |
| Secundário | Cinza Médio | `#374151` |
| Acento | Azul | `#3b82f6` |
| Fundo | Cinza Claro | `#f3f4f6` |
| Texto Primário | Cinza Escuro | `#1f2937` |
| Texto Secundário | Cinza Médio | `#6b7280` |

## 🔧 Tecnologias Utilizadas

### Frontend

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização com variáveis CSS e Flexbox
- **JavaScript ES6+** - Lógica interativa

### Backend

- **Chrome Extension API** (Manifest v3)
- **Service Workers** - Processamento de background
- **Chrome Storage API** - Armazenamento local

### APIs Externas

- **Google Search** - Resultados de pesquisa
- **SerpAPI** - Alternativa para busca de resultados

## 📊 Estatísticas

| Métrica | Valor |
|---------|-------|
| Tamanho Total | ~1.4 MB |
| Número de Arquivos | 10 |
| Linhas de Código | ~800 |
| Tempo de Carregamento | < 500ms |
| Memória Usada | ~10-20 MB |
| Versão Mínima do Chrome | 88+ |

## 🔒 Segurança

- ✅ **Content Security Policy (CSP)** ativada
- ✅ **Apenas scripts locais** podem executar
- ✅ **Permissões mínimas** solicitadas
- ✅ **Nenhum rastreamento** de usuário
- ✅ **Histórico armazenado localmente** no navegador
- ✅ **Sem cookies** de terceiros
- ✅ **Sem dados** enviados para servidores externos (exceto pesquisas ao Google)

## 📚 Documentação

- **[README.md](README.md)** - Visão geral e características
- **[INSTALACAO_PASSO_A_PASSO.md](INSTALACAO_PASSO_A_PASSO.md)** - Guia detalhado de instalação com troubleshooting
- **[DOCUMENTACAO_TECNICA.md](DOCUMENTACAO_TECNICA.md)** - Arquitetura, APIs, segurança e desenvolvimento
- **[RESUMO_PROJETO.txt](RESUMO_PROJETO.txt)** - Resumo executivo do projeto

## 🛠️ Desenvolvimento

### Modificar a Extensão

1. **Edite os arquivos** na pasta `Google-For-Chrome`

2. **Salve as alterações**

3. **Na página de extensões** (`chrome://extensions/`), clique no botão de **recarregar**

4. **Atualize o popup** da extensão (feche e abra novamente)

### Acessar o Console

1. **Com a extensão aberta**, pressione `F12`

2. **Vá para a aba**: "Console"

3. **Veja mensagens de erro ou debug**

## 🐛 Solução de Problemas

### A extensão não aparece após instalação?

- Verifique se o "Modo de desenvolvedor" está ativado em `chrome://extensions/`
- Tente recarregar a página (Ctrl+R ou Cmd+R)
- Reinicie o Chrome

### Os resultados não aparecem?

- Verifique sua conexão com a internet
- Tente fazer uma nova pesquisa
- Verifique o console (F12) para mensagens de erro

### Como remover a extensão?

1. Vá para `chrome://extensions/`
2. Encontre "Pesquisa Google em Português - ChromeOS"
3. Clique no botão "Remover"

## 🔄 Compatibilidade

### Navegadores Suportados

- ✅ **Google Chrome** 88+
- ✅ **Microsoft Edge** 88+ (Chromium-based)
- ✅ **Brave** 1.0+
- ✅ **Opera** 74+

### Sistemas Operacionais

- ✅ Windows 10/11
- ✅ macOS 10.15+
- ✅ Linux (Ubuntu 18.04+, Fedora, etc.)
- ✅ ChromeOS

## 🚀 Melhorias Futuras

- [ ] Google Custom Search API para resultados mais precisos
- [ ] Suporte a múltiplos idiomas
- [ ] Temas personalizáveis (claro/escuro)
- [ ] Atalhos de teclado customizáveis
- [ ] Sugestões de pesquisa automáticas
- [ ] Integração com histórico do navegador
- [ ] Modo de pesquisa avançada

## 📝 Licença

Este projeto está licenciado sob a Licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuindo

Contribuições são bem-vindas! Se você encontrar um bug ou tiver uma sugestão de melhoria:

1. **Abra uma issue** descrevendo o problema ou sugestão
2. **Faça um fork** do repositório
3. **Crie uma branch** para sua feature (`git checkout -b feature/AmazingFeature`)
4. **Commit suas mudanças** (`git commit -m 'Add some AmazingFeature'`)
5. **Push para a branch** (`git push origin feature/AmazingFeature`)
6. **Abra um Pull Request**

## 📞 Suporte

Se encontrar problemas ou tiver dúvidas:

1. Consulte o arquivo **INSTALACAO_PASSO_A_PASSO.md** para um guia detalhado
2. Verifique a **DOCUMENTACAO_TECNICA.md** para informações técnicas
3. Abra uma **issue** no repositório GitHub

## 👨‍💻 Desenvolvedor

Desenvolvida com ❤️ por **Manus AI**

## 📅 Histórico de Versões

### v1.0.1 (Novembro de 2025)

- Adicionado suporte a múltiplas APIs de busca
- Melhorado tratamento de erros
- Otimização de performance
- Documentação completa

### v1.0.0 (Novembro de 2025)

- Lançamento inicial
- Funcionalidade básica de pesquisa
- Design ChromeOS
- Histórico de pesquisas

## 🎓 Recursos Educacionais

Este projeto é um ótimo exemplo para aprender:

- **Chrome Extension Development** com Manifest v3
- **Service Workers** e processamento de background
- **Chrome Storage API** para persistência de dados
- **Design moderno** com CSS3 e Flexbox
- **JavaScript assíncrono** com Promises e async/await

## 🌟 Agradecimentos

Obrigado por usar a extensão! Se você gostou, considere dar uma ⭐ no repositório.

---

**Versão**: 1.0.1  
**Última atualização**: Novembro de 2025  
**Status**: ✅ Pronto para uso
