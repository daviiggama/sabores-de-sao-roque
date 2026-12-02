<?php
/* ===================================================
   mapa.php — GET /api/mapa.php
   Informa ao front-end a chave pública do Google Maps
   (a chave do Maps JavaScript é pública por natureza;
   restrinja-a ao seu domínio no Google Cloud).
=================================================== */

require_once __DIR__ . '/config.php';
require_once __DIR__ . '/conexao.php';

responderJson([
    'chave' => GOOGLE_MAPS_KEY,
    'centro' => ['lat' => SAO_ROQUE_LAT, 'lng' => SAO_ROQUE_LNG],
]);
