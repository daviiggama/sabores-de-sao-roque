<?php
/* ===================================================
   config.php — configurações do servidor
   Os valores vêm de variáveis de ambiente. Sem elas,
   valem os padrões do XAMPP. Nunca grave chaves reais
   neste arquivo: ele vai para o repositório.
=================================================== */

function ambiente(string $nome, string $padrao): string
{
    $valor = getenv($nome);
    return ($valor === false || $valor === '') ? $padrao : $valor;
}

// Banco de dados (padrão do XAMPP: usuário root, sem senha)
define('DB_HOST', ambiente('DB_HOST', 'localhost'));
define('DB_NOME', ambiente('DB_NOME', 'sabores_sao_roque'));
define('DB_USUARIO', ambiente('DB_USUARIO', 'root'));
define('DB_SENHA', ambiente('DB_SENHA', ''));

// Google Maps JavaScript API (com Geocoding API ativada).
// Sem chave, o mapa usa o modo incorporado do Google Maps,
// que mostra um restaurante por vez.
define('GOOGLE_MAPS_KEY', ambiente('GOOGLE_MAPS_KEY', ''));

// OpenWeatherMap (plano gratuito). Sem chave, o clima não aparece.
define('OPENWEATHER_KEY', ambiente('OPENWEATHER_KEY', ''));

// Coordenadas do centro de São Roque, usadas no clima e no mapa
const SAO_ROQUE_LAT = -23.5226;
const SAO_ROQUE_LNG = -47.1356;
