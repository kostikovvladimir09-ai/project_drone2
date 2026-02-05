<?php

require_once __DIR__ . '/config.php';


$userId = $_SESSION['user_id'] ?? null;
$alertError = '';
$alertSuccess = '';


$user = [
  'display_name' => 'Гость',
  'email' => 'guest@example.com'
];


if ($userId) {
  $stmt = $mysqli->prepare('SELECT `name`, `email`, `pass` FROM `users` WHERE `id` = ?');
  if ($stmt) {
    $stmt->bind_param('i', $userId);
    $stmt->execute();
    $result = $stmt->get_result();
    if ($row = $result->fetch_assoc()) {
      $user['display_name'] = $row['name'];
      $user['email'] = $row['email'];
      $user['pass_hash'] = $row['pass'];
    }
    $stmt->close();
  }
}


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  if (!$userId) {
    $alertError = 'Авторизуйтесь, чтобы редактировать профиль.';
  } else {
    $action = $_POST['action'] ?? '';

    if ($action === 'update_profile') {
      $name  = trim($_POST['name'] ?? '');
      $email = trim($_POST['email'] ?? '');

      if ($name === '' || $email === '') {
        $alertError = 'Имя и email не могут быть пустыми.';
      } else {
        
        $check = $mysqli->prepare('SELECT id FROM users WHERE email = ? AND id <> ? LIMIT 1');
        $check->bind_param('si', $email, $userId);
        $check->execute();
        $check->store_result();
        if ($check->num_rows > 0) {
          $alertError = 'Этот email уже используется другим аккаунтом.';
        } else {
          $check->close();
          $now = date('Y-m-d H:i:s');
          $stmt = $mysqli->prepare('UPDATE users SET name = ?, email = ?, date_edit = ? WHERE id = ?');
          $stmt->bind_param('sssi', $name, $email, $now, $userId);
          if ($stmt->execute()) {
            $alertSuccess = 'Профиль обновлен.';
            $user['display_name'] = $name;
            $user['email'] = $email;
            $_SESSION['user_name'] = $name;
          } else {
            $alertError = 'Не удалось обновить профиль.';
          }
        }
      }
    } elseif ($action === 'change_password') {
      $current = trim($_POST['current_pass'] ?? '');
      $new     = trim($_POST['new_pass'] ?? '');

      if ($current === '' || $new === '') {
        $alertError = 'Заполните оба поля пароля.';
      } elseif (strlen($new) < 6) {
        $alertError = 'Новый пароль должен быть не короче 6 символов.';
      } elseif (!isset($user['pass_hash']) || !password_verify($current, $user['pass_hash'])) {
        $alertError = 'Текущий пароль неверен.';
      } else {
        $hash = password_hash($new, PASSWORD_DEFAULT);
        $now  = date('Y-m-d H:i:s');
        $stmt = $mysqli->prepare('UPDATE users SET pass = ?, date_edit = ? WHERE id = ?');
        $stmt->bind_param('ssi', $hash, $now, $userId);
        if ($stmt->execute()) {
          $alertSuccess = 'Пароль обновлен.';
          $user['pass_hash'] = $hash;
        } else {
          $alertError = 'Не удалось обновить пароль.';
        }
      }
    } else {
      $alertError = 'Неизвестное действие.';
    }
  }
}
?>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Профиль — DroneConfig</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styleindex.css">
</head>
<body class="page-profile">
  <header class="site-header">
    <div class="container nav">
      <a class="logo" href="index.html">DroneConfig</a>
      <nav class="menu">
        <a href="index.html">Главная</a>
        <a href="configurator.html">Конфигуратор</a>
        <a href="mybuilds.html">Мои сборки</a>
        <a href="profile.php" class="active">Профиль</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="auth-shell">
      <div class="container">
        <div class="auth-card">
          <div class="auth-card__content profile-layout" style="gap: 16px;">
            <div class="profile-hero">
              <div class="profile-hero__badge">Ваш профиль</div>
              <div class="profile-hero__title">Аккаунт</div>
              <div class="profile-hero__text">Здесь вы можете посмотреть и обновить свои данные, а также сменить пароль.</div>
            </div>

            <?php if ($alertError): ?>
              <div class="alert error"><?php echo htmlspecialchars($alertError); ?></div>
            <?php elseif ($alertSuccess): ?>
              <div class="alert"><?php echo htmlspecialchars($alertSuccess); ?></div>
            <?php endif; ?>

            <div class="profile-panels">
              <section class="profile-panel is-active" id="tab-account">
                <?php if ($userId): ?>
                  <div class="profile-card" style="gap: 12px;">
                    <div class="build-title"><?php echo htmlspecialchars($user['display_name']); ?></div>
                    <div class="profile-meta">
                      <span>Email: <?php echo htmlspecialchars($user['email']); ?></span>
                    </div>
                    <div class="btn-row" style="margin-top: 6px;">
                      <a class="btn primary" href="configurator.html">Перейти в конфигуратор</a>
                      <a class="btn ghost" href="logout.php">Выйти</a>
                    </div>
                  </div>

                  <div class="profile-card" style="gap: 12px;">
                    <div class="build-title">Данные профиля</div>
                    <form class="form" method="post">
                      <input type="hidden" name="action" value="update_profile">
                      <div class="form-row">
                        <label class="form-label" for="name">Имя</label>
                        <input class="input" id="name" type="text" name="name" value="<?php echo htmlspecialchars($user['display_name']); ?>" required>
                      </div>
                      <div class="form-row">
                        <label class="form-label" for="email">Email</label>
                        <input class="input" id="email" type="email" name="email" value="<?php echo htmlspecialchars($user['email']); ?>" required>
                      </div>
                      <div class="btn-row" style="margin-top: 4px;">
                        <button class="btn primary" type="submit">Сохранить</button>
                      </div>
                    </form>
                  </div>

                  <div class="profile-card" style="gap: 12px;">
                    <div class="build-title">Смена пароля</div>
                    <form class="form" method="post">
                      <input type="hidden" name="action" value="change_password">
                      <div class="form-row">
                        <label class="form-label" for="current_pass">Текущий пароль</label>
                        <input class="input" id="current_pass" type="password" name="current_pass" placeholder="••••••••" required>
                      </div>
                      <div class="form-row">
                        <label class="form-label" for="new_pass">Новый пароль</label>
                        <input class="input" id="new_pass" type="password" name="new_pass" placeholder="Минимум 6 символов" required>
                      </div>
                      <div class="btn-row" style="margin-top: 4px;">
                        <button class="btn primary" type="submit">Обновить пароль</button>
                      </div>
                    </form>
                  </div>
                <?php else: ?>
                  <div class="alert">
                    Вы не вошли в аккаунт. Войдите или зарегистрируйтесь, чтобы управлять профилем.
                  </div>
                  <div class="btn-row" style="margin-top: 6px;">
                    <a class="btn primary" href="login.php">Войти</a>
                    <a class="btn ghost" href="register.php">Зарегистрироваться</a>
                  </div>
                <?php endif; ?>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">© 2025-2026 DroneConfig</div>
  </footer>
  <script src="js/profile.js"></script>
</body>
</html>

