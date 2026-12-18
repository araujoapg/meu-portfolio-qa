# Portfólio de QA — Ana Paula Goulart Araujo

##  Sobre mim
Profissional em transição para Qualidade de Software (QA), com foco em testes manuais e automação. Este repositório reúne evidências práticas do meu raciocínio como testador, aplicadas em um sistema real de demonstração.

##  Projeto
- **Sistema testado:** SauceDemo (https://www.saucedemo.com/)
- **Ferramentas:** Markdown, Cypress, Playwright, Mochawesome, GitHub Actions

##  Estrutura do Portfólio
-  `/documentos`: plano de testes, casos de teste e relatório de bugs.
-  `/automacao`: scripts de automação (Cypress e Playwright), configuração e README de execução.
-  `/evidencias`: prints, vídeos e relatórios HTML dos testes.
-  `.github/workflows`: pipelines de CI/CD (Cypress e Playwright).

##  Destaques
- Mapeamento de cenários positivos, negativos e limites (edge cases).
- Relatórios de bug com passos claros, ambiente e severidade.
- Automação de 4 fluxos críticos com **Cypress** (relatório Mochawesome).
- Automação cross-browser com **Playwright** (Chromium, Firefox e WebKit — 12 testes).
- Pipelines CI/CD configurados via GitHub Actions para ambas as ferramentas.

##  Links
- [Plano de Testes](./documentos/plano-de-testes.md)
- [Casos de Teste](./documentos/casos-de-teste.md)
- [Relatório de Bugs](./documentos/relatorio-de-bugs.md)
- [Automação](./automacao/README.md)
- [Evidências](./evidencias/)

##  CI/CD
Os testes de automação (Cypress e Playwright) rodam automaticamente a cada push via GitHub Actions: [Ver pipelines](https://github.com/araujoapg/meu-portfolio-qa/actions)