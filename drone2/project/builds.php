<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

function respond($code, $data = []) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function buildPrices(array $selections): array {
    $prices = [
        'frame' => [
            'frame_cinelog_v3' => 8500,
            'frame_iFlight_Protek35' => 9000,
            'frame_iFlight_Nazgul5_V3' => 6500,
            'frame_TBS_Source_One_V5' => 4500,
            'frame_flywoo_explorer_lr4' => 12000,
        ],
        'camera' => [
            'camera_dji_o4_pro' => 19000,
            'camera_RunCam_Nano_3' => 2000,
            'camera_runcam_phoenix_2_nano' => 2500,
            'camera_Foxeer_Predator_5' => 2800,
            'camera_caddx_ratel_2' => 3200,
        ],
        'controller' => [
            'fc_matek_h743' => 6000,
            'fc_Diatone_Mamba_F722' => 5500,
            'fc_Holybro_Kakute_F7' => 6500,
            'fc_SpeedyBee_F7_V3' => 6800,
            'fc_iFlight_blitz_f7' => 7000,
            'fc_speedybee_f405_v4' => 4500,
        ],
        'motor' => [
            'motor_SPEEDX2_1404' => 1300,
            'motor_c204_2910kv' => 1500,
            'motor_xing2_2207_1855' => 2200,
            'motor_tm_f60pro4_1950' => 3500,
            'motor_2809_kv12' => 3800,
            'motor_bsc_2812' => 4000,
        ],
        'battery' => [
            'battery_lipo_450' => 1300,
            'battery_GNB_550' => 1500,
            'battery_CNHL_1100' => 2500,
            'battery_tattu_4s_850' => 3000,
            'battery_Tattu_1300 mAh' => 3800,
            'battery_Li-Ion_21700' => 1200,
        ],
        'propellers' => [
            'propeller_Gemfan_D63' => 75,
            'propeller_HQProp_3' => 63,
            'propeller_Gemfan_3_5' => 75,
            'propeller_HQProp_4' => 88,
            'propeller_HQProp_5' => 100,
            'propeller_HQProp_5x4.3x3' => 100,
            'propeller_gemfan_51466' => 113,
        ],
    ];

    $keys = ['frame', 'camera', 'controller', 'motor', 'battery', 'propellers'];
    $out = [];
    $total = 0;

    foreach ($keys as $k) {
        if (empty($selections[$k])) continue;
        $id = (string)$selections[$k];
        if (!isset($prices[$k][$id])) continue;

        $unit = (float)$prices[$k][$id];
        $mult = ($k === 'motor' || $k === 'propellers') ? 4 : 1;
        $lineTotal = $unit * $mult;
        $out[$k] = [
            'unit' => $unit,
            'mult' => $mult,
            'total' => $lineTotal,
        ];
        $total += $lineTotal;
    }

    return ['lines' => $out, 'total' => $total];
}

if (!isset($_SESSION['user_id'])) {
    respond(401, ['error' => 'Требуется вход в аккаунт']);
}

$userId = (int)$_SESSION['user_id'];
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $buildId = isset($_GET['id']) ? (int)$_GET['id'] : null;
    if ($buildId) {
        $stmt = $mysqli->prepare('SELECT id, title, names, selections, final_model, created_at, updated_at FROM builds WHERE user_id = ? AND id = ? LIMIT 1');
        $stmt->bind_param('ii', $userId, $buildId);
        $stmt->execute();
        $res = $stmt->get_result();
        if ($row = $res->fetch_assoc()) {
            $row['names'] = json_decode($row['names'], true) ?: [];
            $row['selections'] = json_decode($row['selections'], true) ?: [];
            $pricing = buildPrices($row['selections']);
            $row['prices'] = $pricing['lines'];
            $row['total_price'] = $pricing['total'];
            respond(200, ['item' => $row]);
        }
        respond(404, ['error' => 'Сборка не найдена']);
    } else {
        $stmt = $mysqli->prepare('SELECT id, title, names, selections, final_model, created_at, updated_at FROM builds WHERE user_id = ? ORDER BY id DESC');
        $stmt->bind_param('i', $userId);
        $stmt->execute();
        $res = $stmt->get_result();
        $items = [];
        while ($row = $res->fetch_assoc()) {
            $row['names'] = json_decode($row['names'], true) ?: [];
            $row['selections'] = json_decode($row['selections'], true) ?: [];
            $pricing = buildPrices($row['selections']);
            $row['prices'] = $pricing['lines'];
            $row['total_price'] = $pricing['total'];
            $items[] = $row;
        }
        respond(200, ['items' => $items]);
    }
}

$payload = json_decode(file_get_contents('php://input'), true) ?? [];
$action = $payload['action'] ?? '';

if ($action === 'save') {
    $build = $payload['build'] ?? [];
    $title = trim($build['title'] ?? 'Сборка');
    $names = $build['names'] ?? [];
    $selections = $build['selections'] ?? [];
    $finalModel = $build['final_model'] ?? '';

    if (!$title || empty($selections)) {
        respond(400, ['error' => 'Не хватает данных для сохранения']);
    }

    $now = date('Y-m-d H:i:s');
    $stmt = $mysqli->prepare(
        'INSERT INTO builds (user_id, title, names, selections, final_model, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    $namesJson = json_encode($names, JSON_UNESCAPED_UNICODE);
    $selJson = json_encode($selections, JSON_UNESCAPED_UNICODE);
    $stmt->bind_param('issssss', $userId, $title, $namesJson, $selJson, $finalModel, $now, $now);

    if ($stmt->execute()) {
        respond(200, ['ok' => true, 'id' => $stmt->insert_id]);
    }
    respond(500, ['error' => 'Не удалось сохранить сборку']);
}

if ($action === 'delete') {
    $id = (int)($payload['id'] ?? 0);
    if (!$id) {
        respond(400, ['error' => 'Не указан id']);
    }
    $stmt = $mysqli->prepare('DELETE FROM builds WHERE id = ? AND user_id = ?');
    $stmt->bind_param('ii', $id, $userId);
    if ($stmt->execute()) {
        respond(200, ['ok' => true]);
    }
    respond(500, ['error' => 'Не удалось удалить сборку']);
}

respond(400, ['error' => 'Неизвестное действие']);

