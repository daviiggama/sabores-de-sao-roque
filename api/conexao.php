<?php
/* ===================================================
   conexao.php — conexão PDO com o MySQL e resposta JSON
=================================================== */

require_once __DIR__ . '/config.php';

function responderJson($dados, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

function conectar(): PDO
{
    try {
        return new PDO(
            'mysql:host=' . DB_HOST . ';dbname=' . DB_NOME . ';charset=utf8mb4',
            DB_USUARIO,
            DB_SENHA,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]
        );
    } catch (PDOException $e) {
        responderJson(['erro' => 'Não foi possível conectar ao banco de dados. Confira o MySQL e o api/config.php.'], 500);
    }
}
