# Plano de Testes — SauceDemo

## Escopo
- **Em escopo:** Login, catálogo de produtos, carrinho e checkout.
- **Fora de escopo:** Cadastro de usuário (não existe no site), testes de performance e testes de segurança aprofundados.

## Riscos identificados
- Usuário bloqueado (`locked_out_user`) pode acessar área logada.
- Produtos com preço incorreto ou imagem quebrada (`problem_user`).
- Finalização de compra sem itens no carrinho.

## Tipos de teste
- Funcional (caixa preta)
- Exploratório
- Regressivo

## Critérios de entrada
- Site acessível e credenciais de teste disponíveis.

## Critérios de saída
- Todos os casos de teste críticos executados.
- Bugs documentados com evidências.

## Ferramentas
- Manual: navegador Chrome
- Automação: Cypress
- Documentação: Markdown / GitHub