# Sabores de São Roque: como rodar

Plataforma web que ordena os restaurantes de São Roque pelas categorias escolhidas pelo usuário.

**Stack:** HTML5, CSS3 e JavaScript (AJAX com `fetch`) no front-end; PHP 8 e MySQL/MariaDB no back-end; Google Maps e OpenWeatherMap como APIs externas.

## Demonstração online

Link: https://sabores-de-sao-roque.vercel.app

A versão publicada na Vercel é estática: a Vercel não executa PHP nem MySQL. Por isso ela usa os dados de `js/dados-locais.js`, com a mesma lógica de busca e ordenação, e mostra um aviso de demonstração. O mapa incorporado continua funcionando; o clima não aparece, pois depende do PHP.

O fluxo completo (AJAX → PHP → MySQL) roda no XAMPP, como descrito abaixo. A pasta `api/` e o `sql/` não são publicados na Vercel (veja `.vercelignore`).

## Rodar no XAMPP

1. Copie a pasta `TG2` para `C:\xampp\htdocs\` (no Mac: `/Applications/XAMPP/htdocs/`).
2. No painel do XAMPP, inicie **Apache** e **MySQL**.
3. Abra `http://localhost/phpmyadmin`, vá em **Importar** e envie o arquivo `sql/banco.sql`. Isso cria o banco `sabores_sao_roque` com as 3 tabelas e os 32 restaurantes.
4. Acesse `http://localhost/TG2`.

O `api/config.php` lê tudo de variáveis de ambiente e, sem elas, usa os padrões do XAMPP (`localhost`, `sabores_sao_roque`, `root`, senha vazia). Se o seu MySQL for diferente, defina `DB_HOST`, `DB_NOME`, `DB_USUARIO` e `DB_SENHA` no ambiente do Apache. Nenhuma chave deve ser gravada no repositório.

## Mapa e clima (opcional)

Pelas variáveis de ambiente:

- `GOOGLE_MAPS_KEY`: chave da Maps JavaScript API com a Geocoding API ativada. Com a chave, o mapa mostra todos os restaurantes do resultado como marcadores coloridos por categoria. Sem chave, o mapa usa o modo incorporado do Google Maps e mostra um restaurante por vez (botão "Ver no mapa").
- `OPENWEATHER_KEY`: chave gratuita da OpenWeatherMap. Com a chave, o clima atual de São Roque aparece no cabeçalho. Sem chave, o bloco do clima fica oculto.

## Estrutura

```
TG2/
├── index.html            página principal
├── style.css
├── js/
│   ├── app.js            filtros, AJAX, mapa e clima
│   └── dados-locais.js   cópia dos dados, usada só se o PHP não responder
├── api/
│   ├── config.php        banco e chaves das APIs
│   ├── conexao.php       conexão PDO e resposta JSON
│   ├── categorias.php    GET: lista as 14 categorias
│   ├── restaurantes.php  GET ?categorias=3,11: busca com ordenação por relevância
│   ├── clima.php         GET: clima de São Roque (OpenWeatherMap)
│   └── mapa.php          GET: chave pública do Google Maps
└── sql/
    └── banco.sql         criação das tabelas e carga dos dados
```

## A consulta de relevância

`api/restaurantes.php` conta quantas das categorias escolhidas cada restaurante possui e ordena do maior para o menor:

```sql
SELECT r.*, s.score
  FROM restaurantes r
  JOIN (SELECT restaurante_id, COUNT(categoria_id) AS score
          FROM restaurante_categoria
         WHERE categoria_id IN (?, ?)
         GROUP BY restaurante_id) s ON s.restaurante_id = r.id
 ORDER BY s.score DESC, r.nome;
```

Os ids chegam por parâmetro e passam por validação e prepared statements (PDO), o que protege contra SQL injection.

## Abrindo sem servidor

Se você abrir o `index.html` direto, sem o XAMPP, a página mostra um aviso e usa `js/dados-locais.js`, com a mesma lógica de ordenação. Serve como plano B na apresentação, caso o servidor falhe.

## Origem dos dados

Os 32 estabelecimentos são reais, com nome, endereço e telefone tirados de fontes públicas (Wanderlog/Google, BaresSP, Guia da Semana, Duo Gourmet), consultadas em dezembro de 2026. Horário e faixa de preço ficaram em branco porque mudam com frequência.
