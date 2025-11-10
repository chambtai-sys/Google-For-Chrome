# Guia de Instalação Passo a Passo

## Pesquisa Google em Português - Extensão Chrome

Siga este guia para instalar a extensão no seu navegador Chrome.

---

## Pré-requisitos

- **Google Chrome** versão 88 ou superior
- Acesso ao computador/laptop
- Conexão com a internet

---

## Opção 1: Instalação via Pasta (Recomendado para Desenvolvimento)

### Passo 1: Preparar a Pasta da Extensão

1. **Baixe ou clone** a pasta `chrome-google-search-ext` para um local permanente no seu computador
   - Recomendado: `C:\Users\[SeuUsuário]\Documents\chrome-extensions\` (Windows)
   - Ou: `~/Documents/chrome-extensions/` (Mac/Linux)

2. **Não mova a pasta** depois de instalar, pois o Chrome precisa acessá-la continuamente

### Passo 2: Abrir a Página de Extensões do Chrome

1. **Abra o Google Chrome**

2. **Clique no menu** (três pontos verticais) no canto superior direito

3. **Vá para**: `Mais ferramentas` → `Extensões`
   - Ou digite na barra de endereço: `chrome://extensions/`

### Passo 3: Ativar o Modo de Desenvolvedor

1. **No canto superior direito** da página de extensões, procure o switch **"Modo de desenvolvedor"**

2. **Clique para ativar** (ficará azul/ativo)

### Passo 4: Carregar a Extensão

1. **Clique no botão** "Carregar extensão não empacotada"

2. **Navegue até a pasta** `chrome-google-search-ext`

3. **Selecione a pasta** e clique em "Selecionar pasta"

### Passo 5: Verificar a Instalação

1. A extensão deve aparecer na lista com um ícone azul

2. Você verá informações como:
   - Nome: "Pesquisa Google em Português - ChromeOS"
   - ID da extensão
   - Versão: 1.0.1

3. **Procure o ícone** na barra de ferramentas do Chrome (canto superior direito)

---

## Opção 2: Instalação via Arquivo ZIP

### Passo 1: Extrair o Arquivo

1. **Clique com botão direito** no arquivo `chrome-google-search-ext.zip`

2. **Selecione**: `Extrair tudo` (Windows) ou `Descompactar` (Mac)

3. **Escolha um local permanente** para a pasta extraída

### Passo 2 a 5: 
Siga os mesmos passos da Opção 1 acima

---

## Primeiro Uso

### Acessar a Extensão

1. **Clique no ícone** da extensão na barra de ferramentas
   - Se não vir o ícone, clique no ícone de quebra-cabeça e procure "Pesquisa Google"

2. **Um popup será aberto** com a interface de pesquisa

### Fazer uma Pesquisa

1. **Digite sua pesquisa** no campo de entrada
   - Exemplo: "Python tutorial"

2. **Pressione Enter** ou **clique no botão de lupa**

3. **Aguarde os resultados** aparecerem

4. **Clique em qualquer resultado** para abrir no Google

---

## Opções Adicionais

### Filtrar por Português

1. **Marque a caixa** "Apenas em Português" para filtrar resultados

2. **Faça uma nova pesquisa** para aplicar o filtro

### Fixar a Extensão na Barra

1. **Clique no ícone de quebra-cabeça** (extensões) na barra de ferramentas

2. **Procure "Pesquisa Google em Português"**

3. **Clique no ícone de alfinete** para fixar na barra

---

## Solução de Problemas

### Problema: Extensão não aparece na lista

**Solução:**
- Verifique se o "Modo de desenvolvedor" está ativado (azul)
- Tente recarregar a página (Ctrl+R ou Cmd+R)
- Feche e abra o Chrome novamente

### Problema: Erro ao carregar a extensão

**Solução:**
- Verifique se todos os arquivos estão na pasta:
  - `manifest.json`
  - `popup.html`
  - `popup.js`
  - `styles.css`
  - `background.js`
  - Pasta `icons/` com os 3 ícones
- Verifique se o `manifest.json` está bem formatado (sem erros de sintaxe)

### Problema: Resultados não aparecem

**Solução:**
- Verifique sua conexão com a internet
- Tente fazer uma nova pesquisa
- Abra o console (F12) para ver mensagens de erro
- Aguarde alguns segundos para os resultados carregarem

### Problema: Ícone não aparece na barra

**Solução:**
- Clique no ícone de quebra-cabeça (extensões)
- Procure "Pesquisa Google em Português"
- Clique no ícone de alfinete para fixar

---

## Desinstalar a Extensão

### Se Instalada via Pasta

1. **Vá para**: `chrome://extensions/`

2. **Procure**: "Pesquisa Google em Português - ChromeOS"

3. **Clique no botão**: "Remover"

4. **Confirme** a remoção

5. **Opcionalmente**, delete a pasta do seu computador

---

## Dicas Úteis

- **Atalho de teclado**: Você pode criar um atalho para abrir a extensão rapidamente
- **Histórico**: Suas pesquisas são salvas automaticamente
- **Privacidade**: Nenhum dado é enviado para servidores externos (exceto as pesquisas ao Google)
- **Atualizar**: Se fizer mudanças nos arquivos, clique no botão de recarregar na página de extensões

---

## Recursos Avançados

### Acessar o Console (Para Desenvolvedores)

1. **Com a extensão aberta**, pressione `F12`

2. **Vá para a aba**: "Console"

3. **Veja mensagens de erro ou debug**

### Editar os Arquivos

1. **Abra a pasta** `chrome-google-search-ext` em um editor de texto
2. **Edite os arquivos** (HTML, CSS, JavaScript)
3. **Salve as alterações**
4. **Na página de extensões**, clique no botão de recarregar

---

## Suporte

Se encontrar problemas:

1. **Verifique o README.md** para mais informações
2. **Consulte a página de extensões** para mensagens de erro
3. **Abra o console** (F12) para detalhes técnicos
4. **Reinstale a extensão** se necessário

---

## Próximos Passos

Após instalar com sucesso:

1. **Teste a pesquisa** com diferentes termos
2. **Explore as opções** de filtro
3. **Verifique o histórico** de pesquisas
4. **Customize conforme necessário**

---

**Versão**: 1.0.1  
**Última atualização**: Novembro de 2025

Aproveite sua nova extensão de pesquisa! 🚀
