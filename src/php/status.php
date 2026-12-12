<?php
// Example server script: copied to build/ by `npm run buildJSnoMinPhp`.
header('Content-Type: application/json; charset=utf-8');
echo json_encode(['status' => 'ok', 'php' => PHP_MAJOR_VERSION]);
