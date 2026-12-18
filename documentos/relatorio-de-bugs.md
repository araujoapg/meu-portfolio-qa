# Relatório de Bugs — SauceDemo

## BUG-001 — [Login] Mensagem de erro não exibe ao tentar login com campo vazio
- **Ambiente:** Chrome 121, Windows 11, SauceDemo
- **Passos para reproduzir:**
  1. Acessar `saucedemo.com`
  2. Deixar campos vazios
  3. Clicar em Login
- **Resultado Atual:** (descreva o que aconteceu)
- **Resultado Esperado:** Mensagem "Username is required" abaixo do campo
- **Severidade:** Média
- **Evidência:** `evidencias/bug-001.mp4`

## BUG-002 — [Catálogo] Imagem do produto quebrada com problem_user
- **Ambiente:** Chrome 121, Windows 11, SauceDemo
- **Passos para reproduzir:**
  1. Login com `problem_user` / `secret_sauce`
  2. Observar as imagens dos produtos
- **Resultado Atual:** Imagens exibem placeholder quebrado
- **Resultado Esperado:** Imagens dos produtos carregadas corretamente
- **Severidade:** Baixa
- **Evidência:** `evidencias/bug-002.png`