<h1 align="center">
  Tabuada<span style="color: #00F0FF;">.</span>
</h1>

<p align="center">
  <img alt="GitHub language count" src="https://img.shields.io/github/languages/count/nexuscleo/gerador-tabuada">
  <img alt="Repository size" src="https://img.shields.io/github/repo-size/nexuscleo/gerador-tabuada">
  <a href="https://github.com/nexuscleo/gerador-tabuada/commits/master">
    <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/nexuscleo/gerador-tabuada">
  </a>
  <img alt="License" src="https://img.shields.io/badge/license-MIT-brightgreen">
</p>

<p align="center">
  <strong>Um gerador de tabuada web moderno, performático e esteticamente refinado.</strong>
</p>

<hr>

## 🚀 Visão Geral do Projeto

O **Gerador de Tabuada** é uma aplicação web focada em fornecer uma experiência interativa e visualmente atraente para a geração de operações matemáticas de multiplicação. Construído com a tríade fundamental da web (HTML5, CSS3 e Vanilla JavaScript), o projeto adota uma arquitetura limpa, dispensando frameworks pesados para garantir o máximo de performance e fluidez.

A interface foi projetada utilizando a tendência de **Glassmorphism** combinada com elementos **Neon**, criando uma estética futurista em *dark mode* que não apenas atrai o usuário visualmente, mas também aplica boas práticas de UI/UX com animações em cascata (*staggered animations*) e validações em tempo real.

## ✨ Funcionalidades Principais

- **Geração Dinâmica:** Cálculo e renderização da tabuada (do 0 ao 10) instantaneamente ao interagir com a interface.
- **Validação de Entrada:** Tratamento de erros para entradas vazias com *feedback* visual imediato (animação *shake*).
- **Design Glassmorphism & Neon:** Interface imersiva utilizando `backdrop-filter`, contrastes elevados e brilhos (`box-shadow`, `text-shadow`) simulando neon em tons de ciano (`#00F0FF`).
- **Suporte a Acessibilidade (a11y) e UX:** Suporte a tecla `Enter` para submissão do formulário e foco automático nos campos necessários.
- **Responsividade Total:** Interface adaptável utilizando *Media Queries*, garantindo uma experiência perfeita tanto em *desktops* quanto em *smartphones*.
- **Otimização para SEO:** Metadados, Open Graph e hierarquia semântica implementados.
- **Integração AdSense Ready:** Estrutura base preparada e arquivo `ads.txt` presente para monetização com Google AdSense.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído inteiramente com tecnologias nativas (*Vanilla*), focando em performance e manutenção:

- **HTML5:** Semântica adequada, estruturação de formulários e *SEO/Open Graph tags*.
- **CSS3:** 
  - Variáveis Nativas e Flexbox.
  - Efeitos avançados: `backdrop-filter`, `radial-gradient`, `text-shadow`.
  - Animações via `@keyframes` (`fadeIn`, `shake`).
  - Fontes externas do Google Fonts (`Inter`) e ícones do FontAwesome.
- **JavaScript (ES6+):**
  - Manipulação de DOM e injeção dinâmica de elementos (`document.createElement`).
  - *Event Listeners* (`click`, `keypress`).
  - Interpolação de *Strings* (*Template Literals*) e estilização dinâmica via JS (`animationDelay`).

## 📂 Estrutura de Arquivos

```bash
gerador-tabuada/
├── index.html       # Estrutura principal da página e metadados.
├── style.css        # Estilização completa, design system e animações.
├── script.js        # Lógica de negócio, validação e manipulação do DOM.
├── ads.txt          # Arquivo para validação de monetização do AdSense.
├── robots.txt       # Diretrizes para indexadores e crawlers de busca.
└── README.md        # Esta documentação técnica.
```

## ⚙️ Detalhes Técnicos de Implementação

### 1. Manipulação do DOM e Performance
A renderização dos itens da tabuada é feita dinamicamente via JavaScript. Ao invés de concatenar uma grande *string* de HTML (o que é mais rápido de escrever, mas pior para manipulação individual), foi adotado o uso de `document.createElement('li')` combinado com `appendChild()`. Isso permite a injeção do delay dinâmico em cada linha para o efeito em cascata:

```javascript
// Exemplo de injeção dinâmica com delay para animação fluida
item.style.animationDelay = `${i * 0.05}s`;
tab.appendChild(item);
```

### 2. Tratamento de Erros e Feedback Visual
Quando o usuário tenta gerar a tabuada sem informar um número, a função de geração é interrompida (`return` *early exit*) e uma animação CSS de `shake` é disparada na mensagem de erro, capturando a atenção do usuário.

```css
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}
```

## 🚀 Como Executar o Projeto Localmente

Como o projeto utiliza tecnologias puras de *frontend*, a execução é trivial e não exige ambientes complexos como Node.js ou bundlers.

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/nexuscleo/gerador-tabuada.git
   ```
2. **Navegue até o diretório:**
   ```bash
   cd gerador-tabuada
   ```
3. **Execute:**
   Basta abrir o arquivo `index.html` em qualquer navegador web moderno de sua preferência.
   *Dica: Caso utilize o VS Code, você pode usar a extensão **Live Server** para rodar o projeto com live reload.*

## 📈 Integração AdSense

Este projeto está pré-configurado para o Google AdSense. Para ativar seus anúncios:
1. Altere o arquivo `ads.txt` substituindo os dados temporários pelos dados fornecidos pelo Google.
2. No `index.html`, substitua o valor `ca-pub-XXXXXXXXXXXXXXXX` pelo seu **Publisher ID** nas *meta tags* e no *script* do AdSense.

## 👨‍💻 Autor

Criado e mantido por **Nexuscleo** e estruturado para fins educacionais e de demonstração de habilidades sólidas em *Vanilla Web Development*.

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/nexuscleo)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/nexuscleo/)

---
<p align="center">Distribuído sob a licença MIT. Veja o arquivo <code>LICENSE</code> para mais detalhes.</p>
