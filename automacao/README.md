# Automação — SauceDemo (Cypress)

## Por que SauceDemo?
Aplicação pública, estável e com fluxos completos de e-commerce, ideal para demonstrar automação de UI.

## O que foi testado
- Login com sucesso e inválido
- Adicionar/remover produto do carrinho
- Finalizar compra

## Tecnologias
- Cypress
- Mochawesome
- GitHub Actions

## Como rodar
```bash
npm install
npx cypress open   # modo interativo
npx cypress run    # modo headless + relatório

```
## Automação com Playwright (Cross-Browser)

Além do Cypress, o projeto conta com uma suíte de testes E2E em **Playwright** (JavaScript), espelhando os fluxos críticos do SauceDemo e validando a experiência do usuário em diferentes navegadores.

### Fluxos automatizados
- Login com sucesso e com credenciais inválidas
- Adicionar e remover produto do carrinho
- Finalizar compra com sucesso

### Navegadores validados
- Chromium (Chrome/Edge)
- Firefox
- WebKit (Safari)

###  Como rodar
```bash
cd playwright
npm install
npx playwright test
npx playwright show-report
```

###  CI/CD
Os testes do Playwright rodam automaticamente a cada push via GitHub Actions.