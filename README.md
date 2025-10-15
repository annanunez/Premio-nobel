# Nobel Prize Explorer 🏆

Uma aplicação web elegante e interativa para explorar os laureados do Prêmio Nobel desde 1901, com design premium em tons dourados e animações sofisticadas.

## 🌟 Características

### Design Premium
- **Tema Dourado Elegante**: Paleta de cores sofisticada com gradientes dourados e tons navy
- **Animações Suaves**: Transições e animações em todos os elementos para uma experiência fluida
- **Elementos Decorativos**: Medalhas e estrelas flutuantes em segundo plano
- **Responsivo**: Adapta-se perfeitamente a dispositivos móveis, tablets e desktops

### Funcionalidades
- **Busca por Categoria**: Filtre prêmios por Física, Química, Medicina, Literatura, Paz e Economia
- **Busca por Ano**: Encontre prêmios de um ano específico (1901-2025)
- **Estatísticas Dinâmicas**: Visualize o total de prêmios, laureados e países
- **Cards Interativos**: Informações detalhadas sobre cada prêmio e laureado
- **Animações de Carregamento**: Spinner dourado elegante durante o carregamento

### Dados Exibidos
- Nome completo dos laureados
- Categoria do prêmio
- Ano de premiação
- Motivação do prêmio
- Informações biográficas (país, ano de nascimento, gênero)

## 🚀 Como Usar

### Opção 1: Abrir Diretamente no Navegador
1. Descompacte o arquivo `nobel-prize-app.zip`
2. Abra o arquivo `index.html` em seu navegador preferido
3. A aplicação funcionará imediatamente!

### Opção 2: Usar um Servidor Local
Para uma experiência completa, recomendamos servir os arquivos através de um servidor HTTP:

#### Usando Python:
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Usando Node.js:
```bash
npx http-server -p 8000
```

Depois acesse: `http://localhost:8000`

## 📁 Estrutura de Arquivos

```
nobel-prize-app/
├── index.html      # Estrutura HTML da aplicação
├── style.css       # Estilos com tema dourado e animações
├── script.js       # Lógica JavaScript e integração com API
└── README.md       # Este arquivo
```

## 🎨 Paleta de Cores

- **Dourado Escuro**: `#8B6914`
- **Dourado Principal**: `#D4AF37`
- **Dourado Claro**: `#F4E5C2`
- **Dourado Brilhante**: `#FFD700`
- **Navy Profundo**: `#0A1628`
- **Navy Principal**: `#1B2845`
- **Creme**: `#FFF8E7`

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica moderna
- **CSS3**: Gradientes, animações, flexbox e grid
- **JavaScript (ES6+)**: Async/await, fetch API, manipulação do DOM
- **Nobel Prize API v2.1**: Fonte de dados oficial

## 📊 API

A aplicação consome a API oficial do Nobel Prize:
- **Base URL**: `https://api.nobelprize.org/2.1`
- **Endpoints**:
  - `/nobelPrizes` - Lista de prêmios Nobel
  - `/laureates` - Informações sobre laureados

## ✨ Recursos Visuais

### Animações Implementadas
- **Shimmer**: Efeito de brilho no header
- **Float**: Elementos flutuantes (medalhas, ícones)
- **Pulse Glow**: Pulsação luminosa em elementos destacados
- **Fade In/Out**: Transições suaves de entrada
- **Scale**: Efeitos de zoom ao hover
- **Slide**: Deslizamento de elementos

### Efeitos Interativos
- **Hover States**: Todos os elementos interativos respondem ao mouse
- **Transições Suaves**: Mudanças de estado animadas
- **Feedback Visual**: Indicadores visuais para ações do usuário
- **Loading States**: Animação de carregamento elegante

## 🌐 Compatibilidade

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Responsividade

A aplicação é totalmente responsiva e se adapta a:
- 📱 Smartphones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Telas grandes (1400px+)

## 🎯 Funcionalidades Futuras

- [ ] Busca por nome de laureado
- [ ] Filtro por país
- [ ] Gráficos e visualizações de dados
- [ ] Modo escuro
- [ ] Exportação de dados
- [ ] Favoritos e compartilhamento

## 📄 Licença

Este projeto utiliza dados públicos da API do Nobel Prize.
Desenvolvido para fins educacionais e demonstrativos.

## 🙏 Créditos

- **Dados**: [NobelPrize.org API](https://www.nobelprize.org)
- **Design**: Inspirado na elegância e prestígio do Prêmio Nobel
- **Desenvolvido**: 2025

---

**Desenvolvido com ❤️ e muito ☕**
