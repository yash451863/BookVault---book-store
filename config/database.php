<?php
declare(strict_types=1);

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

function bookvault_database_connection(): mysqli
{
    $host = getenv('BOOKVAULT_DB_HOST') ?: '127.0.0.1';
    $port = (int) (getenv('BOOKVAULT_DB_PORT') ?: 3306);
    $database = getenv('BOOKVAULT_DB_NAME') ?: 'bookvault';
    $username = getenv('BOOKVAULT_DB_USER') ?: 'root';
    $password = getenv('BOOKVAULT_DB_PASS') ?: '';

    $connection = new mysqli($host, $username, $password, $database, $port);
    $connection->set_charset('utf8mb4');

    return $connection;
}
