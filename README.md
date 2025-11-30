# Sistema Atlantis

Sistema de gestão para hotéis, pousadas e resorts.

## Requisitos

- Node.js 18+
- npm

## Como rodar

1. Instalar dependências:
```powershell
npm install
```

2. Executar o sistema:
```powershell
node src/js/app/app.js
```

## Como testar

Ao executar o sistema, um menu interativo será exibido. Siga as instruções abaixo para testar cada funcionalidade:

### Teste 1: Cadastrar Cliente
1. Digite `1` (Cadastrar cliente)
2. Escolha `1` para cadastrar titular ou `2` para dependente
3. Informe os dados solicitados (nome, nome social, data de nascimento)
4. Cadastre documentos (RG, CPF ou Passaporte)
5. Informe endereço e telefones

### Teste 2: Listar Clientes
1. Digite `3` (Listar cliente(s))
2. Escolha `1` para listar todos os titulares
3. Ou escolha `2` para listar dependentes de um titular específico

### Teste 3: Visualizar Acomodações
1. Digite `5` (Listar acomodações)
2. O sistema exibirá todas as acomodações disponíveis:
   - Solteiro Simples: 2 camas solteiro, 1 suíte, 1 garagem
   - Solteiro Mais: 1 cama solteiro, 1 suíte, 1 garagem
   - Casal Simples: 1 cama casal, 1 suíte, 1 garagem
   - Família Simples: 1 cama solteiro, 2 camas casal, 1 suíte, 1 garagem
   - Família Mais: 1 cama solteiro, 5 camas casal, 1 suíte, 2 garagens
   - Família Super: 2 camas solteiro, 6 camas casal, 2 suítes, 3 garagens

### Teste 4: Cadastrar Hospedagem (Check-in)
1. Primeiro cadastre um cliente (Teste 1)
2. Digite `6` (Cadastrar hospedagem)
3. Informe o nome do cliente cadastrado
4. Escolha a acomodação pelo índice (0 a 5)
5. A hospedagem será registrada como ativa

### Teste 5: Encerrar Hospedagem (Check-out)
1. Após cadastrar uma hospedagem (Teste 4)
2. Digite `7` (Encerrar hospedagem)
3. Informe o nome do hóspede
4. Escolha qual hospedagem encerrar pelo índice
5. A hospedagem será finalizada com data de saída

### Teste 6: Listar Hospedagens Ativas
1. Digite `8` (Listar hospedagens ativas)
2. O sistema mostrará todas as hospedagens em andamento
3. Exibe: nome do hóspede, acomodação e data de entrada

### Sair do Sistema
- Digite `0` para encerrar o programa

## Compilar TypeScript (opcional)

Se desejar recompilar o código TypeScript:
```powershell
npx tsc
```

Os arquivos JavaScript serão gerados em `src/js/`
