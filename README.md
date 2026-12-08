# Loot Box de Cachorros

## 1. Descrição do projeto

O **Loot Box de Cachorros** é um projeto acadêmico desenvolvido em dupla com HTML, CSS e JavaScript. A aplicação simula a abertura de pacotes de figurinhas de cachorros e utiliza a **Dog CEO API** para obter fotografias aleatórias.

Ao clicar no botão **Abrir pacote**, o sistema realiza uma requisição à API, identifica a raça a partir da URL da imagem, sorteia uma raridade e apresenta uma carta estilizada de acordo com o resultado.

## 2. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Dog CEO API
- Fetch API
- `async` e `await`
- JSON
- `try`, `catch` e `finally`
- Visual Studio Code
- Live Server

## 3. Funcionalidades

- Busca de uma fotografia aleatória de cachorro por meio da API.
- Extração automática da raça do cachorro a partir da URL retornada.
- Sorteio de uma raridade com probabilidades predefinidas.
- Exibição de cores diferentes na carta conforme a raridade.
- Aplicação de animações durante a abertura do pacote.
- Desabilitação do botão enquanto o pacote está sendo aberto.
- Reabilitação do botão após a conclusão da operação.
- Tratamento de erros de requisição e falha no carregamento da imagem.
- Limite de tempo de 8000 milissegundos para a requisição.

## 4. API utilizada

### Endpoint

```text
GET https://dog.ceo/api/breeds/image/random
```

O projeto utiliza o método HTTP `GET` para solicitar uma imagem aleatória de cachorro.

### Exemplo de resposta JSON

```json
{
  "message": "https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg",
  "status": "success"
}
```

| Campo | Tipo | Descrição |
|---|---|---|
| `message` | String | URL da imagem aleatória do cachorro. |
| `status` | String | Situação da requisição. O valor esperado em caso de sucesso é `success`. |

A URL da imagem também é utilizada para identificar a raça. Por exemplo, em `breeds/hound-afghan/n02088094_1003.jpg`, a raça principal é `hound` e a variação é `afghan`, sendo exibida como `hound (afghan)`.

## 5. Probabilidades de raridade

| Raridade | Probabilidade | Faixa gerada pelo `Math.random()` |
|---|---:|---|
| Comum | 70% | 0,00 a menos de 0,70 |
| Raro | 20% | 0,70 a menos de 0,90 |
| Épico | 8% | 0,90 a menos de 0,98 |
| Lendário | 2% | 0,98 a menos de 1,00 |

Cada raridade está associada a uma classe visual da carta:

- Comum: cinza.
- Raro: azul.
- Épico: roxo.
- Lendário: amarelo/dourado.

## 6. Como executar o projeto no Visual Studio Code

1. Abra o Visual Studio Code.
2. Selecione **Arquivo > Abrir Pasta** e abra a pasta `loot-box-modelo`.
3. Instale a extensão **Live Server**, caso ainda não esteja instalada.
4. Clique com o botão direito sobre o arquivo `index.html`.
5. Escolha **Open with Live Server**.
6. Aguarde o navegador abrir a aplicação.
7. Clique no botão **Abrir pacote** para buscar e exibir um cachorro.

Também é possível, em alguns ambientes, clicar no botão **Go Live**, localizado na barra de status do Visual Studio Code, para iniciar o servidor local.

## 7. Tratamento de erros

A função responsável pela requisição utiliza `AbortSignal.timeout(8000)`, estabelecendo um limite de 8000 milissegundos. A resposta HTTP é verificada pela propriedade `response.ok` e o conteúdo JSON é validado pelo campo `status`.

A abertura do pacote é executada dentro de um bloco `try/catch/finally`:

- `try`: busca a imagem, identifica a raça, sorteia a raridade e aguarda o carregamento da fotografia.
- `catch`: registra o erro no console e informa ao usuário que não foi possível abrir o pacote.
- `finally`: reabilita o botão, independentemente de sucesso ou falha.

Falhas na conexão, respostas fora do padrão e erros no carregamento da imagem são tratados pela aplicação sem a aplicação travar.

## 8. Testes de falhas

Os testes abaixo devem ser realizados conforme a atividade. Os resultados registrados devem refletir apenas o que foi observado durante a execução real dos testes.

### 8.1 Endereço inválido

**Procedimento:** alterar temporariamente o endereço da API no JavaScript para uma URL incorreta e tentar abrir um pacote.

**Resultado observado:** *[Preencher após executar o teste. Descrever se a mensagem de erro foi exibida, se o erro foi registrado no console e se o botão foi reabilitado.]*

### 8.2 Sem internet

**Procedimento:** abrir a aplicação no navegador e ativar o modo Offline nas ferramentas de desenvolvedor. Em seguida, clicar em **Abrir pacote**.

**Resultado observado:** *[Preencher após executar o teste. Descrever o comportamento da requisição, a mensagem apresentada ao usuário e o registro no console.]*

### 8.3 Timeout

**Procedimento:** alterar temporariamente o tempo limite da requisição de 8000 milissegundos para 1 milissegundo e clicar em **Abrir pacote**.

**Resultado observado:** *[Preencher após executar o teste. Descrever se o tempo limite foi acionado antes da resposta, se houve mensagem de erro e se o botão voltou a ficar disponível.]*

> **Observação:** os testes acima são responsáveis por validar o tratamento de falhas. Não registrar como confirmado qualquer resultado que não tenha sido observado durante os testes.

## 9. Estrutura do projeto

```text
loot-box-modelo/
├── index.html
├── estilo.css
├── script.js
└── README.md
```

## 10. Integrantes da dupla

- Integrante 1: ______________________________
- Integrante 2: ______________________________
