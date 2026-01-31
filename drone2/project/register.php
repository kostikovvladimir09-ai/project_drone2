<?php
require_once __DIR__ . '/config.php';

$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name  = trim($_POST['name']  ?? '');
    $email = trim($_POST['email'] ?? '');
    $pass  = trim($_POST['pass']  ?? '');

    if ($name === '' || $email === '' || $pass === '') {
        $error = 'Заполните все поля.';
    } else {
        
        $stmt = $mysqli->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
        $stmt->bind_param('s', $email);
        $stmt->execute();
        $stmt->store_result();

        if ($stmt->num_rows > 0) {
            $error = 'Пользователь с таким email уже существует.';
        } else {
            $stmt->close();
            
            $hash = password_hash($pass, PASSWORD_DEFAULT);
            $now  = date('Y-m-d H:i:s');

            $stmt = $mysqli->prepare(
                'INSERT INTO users (name, pass, email, data_reg, date_edit) VALUES (?, ?, ?, ?, ?)'
            );
            $stmt->bind_param('sssss', $name, $hash, $email, $now, $now);

            if ($stmt->execute()) {
                $success = 'Регистрация прошла успешно. Теперь можете войти.';
            } else {
                $error = 'Ошибка при сохранении пользователя.';
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Регистрация — DroneConfig</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styleindex.css">
</head>
<body>
  <header class="site-header">
    <div class="container nav">
      <a class="logo" href="index.html">DroneConfig</a>
      <nav class="menu">
        <a href="index.html">Главная</a>
        <a href="configurator.html">Конфигуратор</a>
        <a href="mybuilds.html">Мои сборки</a>
        <a href="profile.php">Профиль</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="container wrap">
      <h1>Регистрация</h1>
      <p class="lead">Создайте аккаунт, чтобы сохранять свои сборки.</p>

      <?php if ($error): ?>
        <div class="build-item" style="border-color:#f97373;color:#fecaca;"><?php echo htmlspecialchars($error); ?></div>
      <?php elseif ($success): ?>
        <div class="build-item" style="border-color:#4ade80;color:#bbf7d0;"><?php echo htmlspecialchars($success); ?></div>
      <?php endif; ?>

      <form method="post" class="build-item" style="max-width:520px;display:grid;gap:12px;">
        <input class="input" type="text" name="name" placeholder="Имя" required>
        <input class="input" type="email" name="email" placeholder="Email" required>
        <input class="input" type="password" name="pass" placeholder="Пароль" required>
        <div class="build-actions">
          <button class="btn primary" type="submit">Зарегистрироваться</button>
          <a class="btn ghost" href="login.php">У меня уже есть аккаунт</a>
        </div>
      </form>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">© 2025-2026 DroneConfig</div>
  </footer>
</body>
</html>


