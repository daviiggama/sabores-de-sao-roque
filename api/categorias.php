<?php
/* ===================================================
   categorias.php — GET /api/categorias.php
   Devolve as categorias (tópicos) usadas nos filtros.
=================================================== */

require_once __DIR__ . '/conexao.php';

$pdo = conectar();
$categorias = $pdo->query('SELECT id, nome FROM categorias ORDER BY nome')->fetchAll();

foreach ($categorias as &$c) {
    $c['id'] = (int) $c['id'];
}

responderJson($categorias);
