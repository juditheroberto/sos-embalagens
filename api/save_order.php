<?php
// API - Salvar pedido
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Método não permitido']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    echo json_encode(['success' => false, 'message' => 'Dados inválidos']);
    exit;
}

$ordersFile = __DIR__ . '/../data/orders.json';

// Carregar pedidos existentes
if (file_exists($ordersFile)) {
    $json = file_get_contents($ordersFile);
    $orders = json_decode($json, true) ?? ['pedidos' => []];
} else {
    $orders = ['pedidos' => []];
}

// Adicionar novo pedido
$orders['pedidos'][] = $input;

// Salvar
if (file_put_contents($ordersFile, json_encode($orders, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE))) {
    echo json_encode(['success' => true, 'message' => 'Pedido salvo com sucesso']);
} else {
    echo json_encode(['success' => false, 'message' => 'Erro ao salvar pedido']);
}