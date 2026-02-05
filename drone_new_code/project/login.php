<?php
require_once __DIR__ . '/config.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $pass  = trim($_POST['pass']  ?? '');

    if ($email === '' || $pass === '') {
        $error = 'Введите email и пароль.';
    } else {
        $stmt = $mysqli->prepare('SELECT id, pass, name FROM users WHERE email = ? LIMIT 1');
        $stmt->bind_param('s', $email);
        $stmt->execute();
        $result = $stmt->get_result();
        if ($user = $result->fetch_assoc()) {
            if (password_verify($pass, $user['pass'])) {
                
                $_SESSION['user_id'] = (int)$user['id'];
                $_SESSION['user_name'] = $user['name'];
                header('Location: profile.php');
                exit;
            } else {
                $error = 'Неверный пароль.';
            }
        } else {
            $error = 'Пользователь не найден.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Вход — DroneConfig</title>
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
    <section class="auth-shell">
      <div class="container">
        <div class="auth-card">
          <div class="auth-card__side">
            <span class="auth-card__badge">Доступ к сборкам</span>
            <h1 class="auth-card__title">Войдите, чтобы сохранять и делиться дронами</h1>
            <p class="auth-card__text">
              Сохраняйте конфигурации, возвращайтесь к ним на любом устройстве
              и делитесь ссылкой с командой. Авторизация займет меньше минуты.
            </p>
            <ul class="bullet-list">
              <li>Быстрый доступ к историям сборок</li>
              <li>Синхронизация между устройствами</li>
              <li>Экспорт и обмен конфигурациями</li>
            </ul>
          </div>

          <div class="auth-card__content">
            <?php if ($error): ?>
              <div class="alert error"><?php echo htmlspecialchars($error); ?></div>
            <?php endif; ?>

            <form method="post" class="form">
              <div class="form-row">
                <label class="form-label" for="email">Email</label>
                <input class="input" id="email" type="email" name="email" placeholder="you@example.com" required>
              </div>
              <div class="form-row">
                <label class="form-label" for="pass">Пароль</label>
                <input class="input" id="pass" type="password" name="pass" placeholder="••••••••" required>
              </div>

              <div class="btn-row" style="margin-top: 6px;">
                <button class="btn primary" type="submit">Войти</button>
                <a class="btn ghost" href="register.php">Создать аккаунт</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">© 2025-2026 DroneConfig</div>
  </footer>
</body>
</html>


