# Casos de Teste — SauceDemo

## TC-001 — Login com credenciais válidas (Positivo)
- **Pré-condição:** Usuário na página de login
- **Passos:**
  1. Inserir `standard_user`
  2. Inserir `secret_sauce`
  3. Clicar em Login
- **Resultado Esperado:** Redirecionar para `/inventory.html` e exibir "Products".
- **Resultado Real:** Aprovado.
- **Prioridade:** Alta
- **Evidência:** `evidencias/login-sucesso.png`

## TC-002 — Login com credenciais inválidas (Negativo)
- **Pré-condição:** Usuário na página de login
- **Passos:**
  1. Inserir `usuario_invalido`
  2. Inserir `senha_errada`
  3. Clicar em Login
- **Resultado Esperado:** Exibir "Username and password do not match".
- **Resultado Real:** Aprovado.
- **Prioridade:** Alta
- **Evidência:** `evidencias/login-invalido.png`

## TC-003 — Login com campos vazios (Limite/Negativo)
- **Pré-condição:** Usuário na página de login
- **Passos:**
  1. Deixar usuário e senha vazios
  2. Clicar em Login
- **Resultado Esperado:** Exibir "Username is required".
- **Resultado Real:** Aprovado.
- **Prioridade:** Média
- **Evidência:** `evidencias/login-vazio.png`

## TC-004 — Usuário bloqueado (Negativo)
- **Pré-condição:** Usuário na página de login
- **Passos:**
  1. Inserir `locked_out_user`
  2. Inserir `secret_sauce`
  3. Clicar em Login
- **Resultado Esperado:** Exibir "Sorry, this user has been locked out."
- **Resultado Real:** Aprovado.
- **Prioridade:** Alta
- **Evidência:** `evidencias/login-bloqueado.png`

## TC-005 — Adicionar e remover item do carrinho (Positivo)
- **Pré-condição:** Logado como `standard_user`
- **Passos:**
  1. Clicar em "Add to cart" no primeiro produto
  2. Validar badge do carrinho = 1
  3. Clicar em "Remove"
  4. Validar que o badge desapareceu
- **Resultado Esperado:** Badge atualiza corretamente.
- **Resultado Real:** Aprovado.
- **Prioridade:** Alta
- **Evidência:** `evidencias/carrinho.png`

## TC-006 — Finalizar compra com sucesso (Positivo)
- **Pré-condição:** Logado e com 1 item no carrinho
- **Passos:**
  1. Ir ao carrinho
  2. Clicar em Checkout
  3. Preencher First Name, Last Name, Zip
  4. Continuar e clicar em Finish
- **Resultado Esperado:** Exibir "Thank you for your order!".
- **Resultado Real:** Aprovado.
- **Prioridade:** Alta
- **Evidência:** `evidencias/checkout-sucesso.png`