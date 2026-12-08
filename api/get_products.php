
<?php
// API - Listar produtos
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$dataFile = __DIR__ . '/../data/products.json';

if (!file_exists($dataFile)) {
    echo json_encode(['success' => false, 'message' => 'Arquivo de produtos não encontrado']);
    exit;
}

$json = file_get_contents($dataFile);
$data = json_decode($json, true);

if ($data === null) {
    echo json_encode(['success' => false, 'message' => 'Erro ao ler produtos']);
    exit;
}

echo json_encode([
    'success' => true,
    'categorias' => $data['categorias'] ?? [],
    'produtos' => $data['produtos'] ?? []
]);