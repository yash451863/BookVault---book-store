<?php
declare(strict_types=1);

require __DIR__ . '/config/database.php';

$messages = [];
$loadError = null;

try {
    $connection = bookvault_database_connection();
    $result = $connection->query(
        'SELECT id, full_name, email, phone_number, subject, message, is_subscribed, submitted_at
         FROM contact_messages
         ORDER BY id DESC'
    );
    $messages = $result->fetch_all(MYSQLI_ASSOC);
    $result->free();
    $connection->close();
} catch (Throwable $exception) {
    $loadError = $exception->getMessage();
}

function escape_output(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Messages - BookVault</title>
    <style>
        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f4f7f1;
            color: #183328;
        }

        .page {
            max-width: 1200px;
            margin: 0 auto;
            padding: 32px 20px 48px;
        }

        .topbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            margin-bottom: 24px;
        }

        h1 {
            margin: 0;
            font-size: 32px;
        }

        .meta {
            color: #557565;
            font-size: 14px;
        }

        .link {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 16px;
            border-radius: 8px;
            background: #0b4c39;
            color: #fff;
            text-decoration: none;
        }

        .card {
            background: #fff;
            border-radius: 16px;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
            overflow: hidden;
        }

        .status {
            margin-bottom: 18px;
            padding: 14px 16px;
            border-radius: 10px;
            background: #fff1ef;
            color: #7a1f1f;
            border: 1px solid #efc0b8;
        }

        .empty {
            padding: 28px 22px;
            color: #557565;
        }

        .table-wrap {
            overflow-x: auto;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            min-width: 960px;
        }

        th,
        td {
            padding: 14px 16px;
            text-align: left;
            vertical-align: top;
            border-bottom: 1px solid #e5ece6;
            font-size: 14px;
            line-height: 1.5;
        }

        th {
            background: #0b4c39;
            color: #fff;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
        }

        tr:nth-child(even) td {
            background: #fbfdf9;
        }

        .message-cell {
            min-width: 260px;
            white-space: pre-wrap;
        }

        .pill {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 999px;
            background: #eef8ed;
            color: #0b4c39;
            font-size: 12px;
            font-weight: 700;
        }

        .pill.off {
            background: #f1f3ef;
            color: #5f6d64;
        }

        @media (max-width: 768px) {
            .topbar {
                flex-direction: column;
                align-items: flex-start;
            }

            h1 {
                font-size: 26px;
            }
        }
    </style>
</head>
<body>
    <div class="page">
        <div class="topbar">
            <div>
                <h1>Contact Messages</h1>
                <p class="meta">Saved entries from the BookVault contact form.</p>
            </div>
            <a class="link" href="contact.html">Back to Contact Form</a>
        </div>

        <?php if ($loadError !== null): ?>
            <div class="status">Messages load nahi ho paaye: <?php echo escape_output($loadError); ?></div>
        <?php endif; ?>

        <div class="card">
            <?php if (count($messages) === 0): ?>
                <div class="empty">Abhi tak koi contact message save nahi hua.</div>
            <?php else: ?>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Subject</th>
                                <th>Message</th>
                                <th>Subscribed</th>
                                <th>Submitted At</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($messages as $message): ?>
                                <tr>
                                    <td><?php echo escape_output((string) $message['id']); ?></td>
                                    <td><?php echo escape_output($message['full_name']); ?></td>
                                    <td><?php echo escape_output($message['email']); ?></td>
                                    <td><?php echo escape_output($message['phone_number'] ?: '-'); ?></td>
                                    <td><?php echo escape_output($message['subject']); ?></td>
                                    <td class="message-cell"><?php echo escape_output($message['message']); ?></td>
                                    <td>
                                        <span class="pill<?php echo (int) $message['is_subscribed'] === 1 ? '' : ' off'; ?>">
                                            <?php echo (int) $message['is_subscribed'] === 1 ? 'Yes' : 'No'; ?>
                                        </span>
                                    </td>
                                    <td><?php echo escape_output($message['submitted_at']); ?></td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>
