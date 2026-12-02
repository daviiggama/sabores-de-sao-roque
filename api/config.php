<?php
/* ===================================================
   config.php — configurações do servidor
   Ajuste aqui os dados do MySQL e as chaves das APIs.
=================================================== */

// Banco de dados (padrão do XAMPP: usuário root, sem senha)
const DB_HOST = 'localhost';
const DB_NOME = 'sabores_sao_roque';
const DB_USUARIO = 'root';
const DB_SENHA = '';

// Google Maps JavaScript API (com Geocoding API ativada).
// Sem chave, o mapa usa o modo incorporado do Google Maps,
// que mostra um restaurante por vez.
const GOOGLE_MAPS_KEY = '';

// OpenWeatherMap (plano gratuito). Sem chave, o clima não aparece.
const OPENWEATHER_KEY = '';

// Coordenadas do centro de São Roque, usadas no clima e no mapa
const SAO_ROQUE_LAT = -23.5226;
const SAO_ROQUE_LNG = -47.1356;
