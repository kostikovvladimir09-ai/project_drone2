(function(){
  const drawer = document.getElementById('drawer');
  const openBtn = document.getElementById('nav-profile');
  const closeBtn = document.getElementById('drawer-close');
  const backdrop = document.getElementById('drawer-backdrop');
  const screenRoot = document.getElementById('auth-screen');

  function addToggleHandlers(ctx){
    ctx.querySelectorAll('.toggle-visibility').forEach(btn => {
      const targetId = btn.getAttribute('data-target');
      const input = ctx.querySelector('#'+CSS.escape(targetId));
      if(!input) return;
      btn.addEventListener('click', function(){
        const showPwd = input.type === 'password';
        input.type = showPwd ? 'text' : 'password';
        this.setAttribute('aria-label', showPwd ? 'Скрыть пароль' : 'Показать пароль');
      });
    });
  }

  
function mountLogin(prefillEmail){
    screenRoot.innerHTML = `
      <form id="form-login" class="form screen" autocomplete="on">
        <h3 class="screen-title">Вход</h3>
        <input class="input" id="login-email" type="email" placeholder="Email" autocomplete="email" />
        <div class="input-wrap">
          <div class="field">
            <input class="input" id="login-password" type="password" placeholder="Пароль" autocomplete="current-password" />
            <button class="toggle-visibility" type="button" aria-label="Показать пароль" data-target="login-password">👁</button>
          </div>
        </div>
        <button id="login-submit" class="btn primary block" type="button">Войти</button>
        <button id="to-signup" class="btn primary block" type="button">Регистрация</button>
      </form>
    `;
    if(prefillEmail){
      const emailInput = screenRoot.querySelector('#login-email');
      if(emailInput) emailInput.value = prefillEmail;
    }
    const submit = screenRoot.querySelector('#login-submit');
    submit && submit.addEventListener('click', function(){
      const email = screenRoot.querySelector('#login-email');
      const pwd = screenRoot.querySelector('#login-password');
      if(email) email.value = "";
      if(pwd) pwd.value = "";
    });
    const toSignupBtn = screenRoot.querySelector('#to-signup');
    toSignupBtn && toSignupBtn.addEventListener('click', function(e){
      e.preventDefault();
      mountSignup();
    });
    addToggleHandlers(screenRoot);
  }

  

function mountSignup(){
    screenRoot.innerHTML = `
      <form id="form-signup" class="form screen" autocomplete="on">
        <h3 class="screen-title">Регистрация</h3>
        <input class="input" id="signup-email" type="email" placeholder="Email" autocomplete="email" />
        <div class="input-wrap">
          <div class="field">
            <input class="input" id="signup-password" type="password" placeholder="Пароль" autocomplete="new-password" />
            <button class="toggle-visibility" type="button" aria-label="Показать пароль" data-target="signup-password">👁</button>
          </div>
        </div>
        <div class="input-wrap">
          <div class="field">
            <input class="input" id="signup-password2" type="password" placeholder="Повторите пароль" autocomplete="new-password" />
            <button class="toggle-visibility" type="button" aria-label="Показать пароль" data-target="signup-password2">👁</button>
          </div>
        </div>
        <button id="signup-submit" class="btn primary block" type="button">Зарегистрироваться</button>
      </form>
    `;
    const submit = screenRoot.querySelector('#signup-submit');
    submit && submit.addEventListener('click', function(){
      const emailInput = screenRoot.querySelector('#signup-email');
      const pwdInput = screenRoot.querySelector('#signup-password');
      const pwd2Input = screenRoot.querySelector('#signup-password2');

      const email = (emailInput?.value || "").trim();
      const pwd = (pwdInput?.value || "").trim();
      const pwd2 = (pwd2Input?.value || "").trim();

      if(!email || !pwd || !pwd2){
        alert("Заполни все поля.");
        return;
      }

      if(pwd !== pwd2){
        alert("Пароли не совпадают.");
        return;
      }

      
      mountLogin(email);
    });
    addToggleHandlers(screenRoot);
  }

function mountForgot(){
    screenRoot.innerHTML = `
      <form id="form-forgot" class="form screen" autocomplete="on">
        <h3 class="screen-title">Восстановление пароля</h3>
        <label class="helper" for="forgot-email">Email</label>
        <input class="input" id="forgot-email" type="email" placeholder="email@example.com" autocomplete="email" />
        <button id="forgot-submit" class="btn primary block" type="button">Отправить ссылку</button>
        <div class="row-end"><a class="link" href="#" id="back-to-login">Вернуться ко входу</a></div>
      </form>
    `;
    const back = screenRoot.querySelector('#back-to-login');
    back && back.addEventListener('click', function(e){ e.preventDefault(); mountLogin(); });
    const submit = screenRoot.querySelector('#forgot-submit');
    submit && submit.addEventListener('click', function(){
      mountLogin();
    });
  }

  function open(){ drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false'); mountLogin(); }
  function close(){ drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); }

  openBtn && openBtn.addEventListener('click', function(e){ e.preventDefault(); open(); });
  closeBtn && closeBtn.addEventListener('click', close);
  backdrop && backdrop.addEventListener('click', close);
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') close(); });
})();
