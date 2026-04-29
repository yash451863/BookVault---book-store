<?php
declare(strict_types=1);

require __DIR__ . '/config/database.php';

function redirect_to_contact(string $status): never
{
    header('Location: contact.html?status=' . urlencode($status));
    exit;
}

function limit_length(string $value, int $maxLength): string
{
    return substr(trim($value), 0, $maxLength);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect_to_contact('invalid_request');
}

$fullName = limit_length((string) ($_POST['name'] ?? ''), 120);
$emailInput = limit_length((string) ($_POST['email'] ?? ''), 190);
$emailAddress = filter_var($emailInput, FILTER_VALIDATE_EMAIL);
$phoneNumber = limit_length((string) ($_POST['phone'] ?? ''), 30);
$subject = limit_length((string) ($_POST['subject'] ?? ''), 120);
$message = limit_length((string) ($_POST['message'] ?? ''), 5000);
$isSubscribed = isset($_POST['subscribe']) ? 1 : 0;

if ($fullName === '' || $emailAddress === false || $subject === '' || $message === '') {
    redirect_to_contact('validation_error');
}

$phoneValue = $phoneNumber === '' ? null : $phoneNumber;

try {
    $connection = bookvault_database_connection();
    $statement = $connection->prepare(
        'INSERT INTO contact_messages (full_name, email, phone_number, subject, message, is_subscribed)
         VALUES (?, ?, ?, ?, ?, ?)'
    );
    $statement->bind_param('sssssi', $fullName, $emailAddress, $phoneValue, $subject, $message, $isSubscribed);
    $statement->execute();
    $statement->close();
    $connection->close();

    redirect_to_contact('success');
} catch (Throwable $exception) {
    error_log('BookVault contact form save failed: ' . $exception->getMessage());
    redirect_to_contact('save_error');
}
