function initProfileTabs() {
  const tabs = document.querySelectorAll(".profile-tab");
  const panels = document.querySelectorAll(".profile-panel");

  function activate(tabName) {
    tabs.forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabName);
    });
    panels.forEach((p) => {
      p.classList.toggle("is-active", p.id === "tab-" + tabName);
    });

    if (tabName === "builds") {
      loadProfileBuildsOnce();
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activate(tab.dataset.tab);
      history.replaceState(null, "", "#tab-" + tab.dataset.tab);
    });
  });

  const hash = window.location.hash.replace("#", "");
  if (hash === "tab-builds") {
    activate("builds");
  } else {
    activate("account");
  }
}

let profileBuildsLoaded = false;

async function loadProfileBuildsOnce() {
  if (profileBuildsLoaded) return;
  profileBuildsLoaded = true;

  const list = document.getElementById("profile-builds");
  const empty = document.getElementById("profile-builds-empty");
  if (!list || !empty) return;

  list.innerHTML = "";

  try {
    const res = await fetch("builds.php");
    const data = await res.json();

    if (res.status === 401) {
      empty.style.display = "block";
      empty.textContent = "Нужно войти, чтобы увидеть свои сборки.";
      return;
    }

    if (!res.ok || data.error) {
      empty.style.display = "block";
      empty.textContent = data.error || "Не удалось загрузить сборки";
      return;
    }

    const builds = (data.items || []).sort((a, b) => (b.id || 0) - (a.id || 0));
    if (builds.length === 0) {
      empty.style.display = "block";
      empty.textContent = "У вас пока нет сохранённых сборок.";
      return;
    }
    empty.style.display = "none";

    builds.forEach((b) => {
      const item = document.createElement("div");
      item.className = "build-item build-card";

      const grid = document.createElement("div");
      grid.className = "build-card__grid";

      const title = document.createElement("div");
      title.className = "build-title";
      title.textContent = b.title || "Сборка #" + b.id;

      const body = document.createElement("div");
      body.className = "build-card__body";
      body.appendChild(title);

      if (b.created_at) {
        const meta = document.createElement("div");
        meta.className = "meta-line";
        meta.textContent = "Создана: " + b.created_at;
        body.appendChild(meta);
      }

      const ul = document.createElement("ul");
      ul.className = "build-parts";

      const names = b.names || {};
      const selections = b.selections || {};

      const keys = ["frame", "camera", "controller", "motor", "battery", "propellers"];
      const labels = {
        frame: "Рама",
        camera: "Камера",
        controller: "Контроллер",
        motor: "Мотор",
        battery: "Аккумулятор",
        propellers: "Пропеллеры",
      };

      keys.forEach((k) => {
        if (!selections[k]) return;
        const li = document.createElement("li");
        li.textContent = (labels[k] || k) + ": " + (names[k] || selections[k]);
        ul.appendChild(li);
      });

      body.appendChild(ul);

      const actions = document.createElement("div");
      actions.className = "build-actions";

      const edit = document.createElement("a");
      edit.className = "btn";
      edit.href = "configurator.html?edit=" + b.id;
      edit.textContent = "Редактировать";

      const del = document.createElement("button");
      del.className = "btn danger";
      del.textContent = "Удалить";
      del.onclick = async () => {
        if (!confirm("Удалить сборку?")) return;
        try {
          const resDel = await fetch("builds.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "delete", id: b.id }),
          });
          const d = await resDel.json();
          if (!resDel.ok || d.error) {
            alert(d.error || "Не удалось удалить");
            return;
          }
          profileBuildsLoaded = false;
          loadProfileBuildsOnce();
        } catch (e) {
          alert("Ошибка сети при удалении");
        }
      };

      actions.appendChild(edit);
      actions.appendChild(del);

      body.appendChild(actions);

      if (b.final_model) {
        const media = document.createElement("div");
        media.className = "build-card__media";
        const mvBox = document.createElement("div");
        mvBox.className = "final-model-box";
        const mv = document.createElement("model-viewer");
        mv.setAttribute("src", b.final_model);
        mv.setAttribute("camera-controls", "");
        mv.setAttribute("auto-rotate", "");
        mv.setAttribute("rotation-per-second", "30deg");
        mv.setAttribute("environment-image", "neutral");
        mv.setAttribute("tone-mapping", "aces");
        mv.setAttribute("shadow-intensity", "1");
        mv.setAttribute("shadow-softness", "0.8");
        mv.setAttribute("exposure", "1.25");
        mvBox.appendChild(mv);
        media.appendChild(mvBox);
        grid.appendChild(body);
        grid.appendChild(media);
      } else {
        grid.appendChild(body);
      }

      item.appendChild(grid);
      list.appendChild(item);
    });
  } catch (e) {
    console.error(e);
    empty.style.display = "block";
    empty.textContent = "Ошибка сети при загрузке сборок";
  }
}

document.addEventListener("DOMContentLoaded", initProfileTabs);


