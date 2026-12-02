<?php
/* ===================================================
   restaurantes.php — GET /api/restaurantes.php?categorias=3,11

   Sem filtro: devolve todos os restaurantes.
   Com filtro: conta quantas das categorias escolhidas cada
   restaurante possui (COUNT) e ordena do maior para o menor.
=================================================== */

require_once __DIR__ . '/conexao.php';

$pdo = conectar();

// Lê os ids das categorias e descarta qualquer valor que não seja número
$ids = [];
if (!empty($_GET['categorias'])) {
    foreach (explode(',', $_GET['categorias']) as $valor) {
        $id = filter_var($valor, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        if ($id !== false) {
            $ids[] = $id;
        }
    }
    $ids = array_values(array_unique($ids));
}

// Lista de categorias de cada restaurante, separadas por "|"
$subTopicos = "(SELECT GROUP_CONCAT(c.nome ORDER BY c.nome SEPARATOR '|')
                  FROM restaurante_categoria rc2
                  JOIN categorias c ON c.id = rc2.categoria_id
                 WHERE rc2.restaurante_id = r.id) AS topicos";

if (count($ids) === 0) {
    $sql = "SELECT r.id, r.nome, r.descricao, r.endereco, r.telefone, r.horario, r.preco, r.emoji,
                   NULL AS score, $subTopicos
              FROM restaurantes r
             ORDER BY r.nome";
    $stmt = $pdo->query($sql);
} else {
    $marcadores = implode(',', array_fill(0, count($ids), '?'));
    $sql = "SELECT r.id, r.nome, r.descricao, r.endereco, r.telefone, r.horario, r.preco, r.emoji,
                   s.score, $subTopicos
              FROM restaurantes r
              JOIN (SELECT restaurante_id, COUNT(categoria_id) AS score
                      FROM restaurante_categoria
                     WHERE categoria_id IN ($marcadores)
                     GROUP BY restaurante_id) s ON s.restaurante_id = r.id
             ORDER BY s.score DESC, r.nome";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($ids);
}

$restaurantes = $stmt->fetchAll();

foreach ($restaurantes as &$r) {
    $r['id'] = (int) $r['id'];
    $r['preco'] = $r['preco'] === null ? null : (int) $r['preco'];
    $r['score'] = $r['score'] === null ? null : (int) $r['score'];
    $r['topicos'] = $r['topicos'] ? explode('|', $r['topicos']) : [];
}

responderJson($restaurantes);
