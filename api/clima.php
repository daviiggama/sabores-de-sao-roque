<?php
/* ===================================================
   clima.php — GET /api/clima.php
   Busca o clima atual de São Roque na OpenWeatherMap.
   A chave fica no servidor; o navegador nunca a vê.
   Guarda a resposta por 10 minutos para poupar chamadas.
=================================================== */

require_once __DIR__ . '/conexao.php';

if (OPENWEATHER_KEY === '') {
    responderJson(['erro' => 'Chave da OpenWeatherMap não configurada em api/config.php.'], 503);
}

$cache = sys_get_temp_dir() . '/sabores_sao_roque_clima.json';
if (is_file($cache) && time() - filemtime($cache) < 600) {
    responderJson(json_decode(file_get_contents($cache), true));
}

$url = 'https://api.openweathermap.org/data/2.5/weather?' . http_build_query([
    'lat' => SAO_ROQUE_LAT,
    'lon' => SAO_ROQUE_LNG,
    'units' => 'metric',
    'lang' => 'pt_br',
    'appid' => OPENWEATHER_KEY,
]);

$ch = curl_init($url);
curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 5]);
$resposta = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$dados = $resposta ? json_decode($resposta, true) : null;
if ($status !== 200 || !isset($dados['main']['temp'])) {
    responderJson(['erro' => 'Não foi possível consultar o clima agora.'], 502);
}

$clima = [
    'temperatura' => round($dados['main']['temp']),
    'descricao' => $dados['weather'][0]['description'] ?? '',
    'icone' => $dados['weather'][0]['icon'] ?? '',
];

file_put_contents($cache, json_encode($clima, JSON_UNESCAPED_UNICODE));
responderJson($clima);
