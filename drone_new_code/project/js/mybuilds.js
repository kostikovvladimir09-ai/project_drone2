async function fetchBuilds() {
  const list = document.getElementById("builds");
  const empty = document.getElementById("empty");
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
      const prices = b.prices || {};

      const formatRub = (amount) => {
        if (typeof amount !== "number" || !Number.isFinite(amount)) return "";
        return new Intl.NumberFormat("ru-RU").format(Math.round(amount)) + " ₽";
      };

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
        const label = (labels[k] || k) + ": " + (names[k] || selections[k]);
        if (prices[k] && typeof prices[k].unit === "number") {
          const unit = prices[k].unit;
          const mult = prices[k].mult || 1;
          const total = prices[k].total;
          if (mult > 1) {
            li.textContent = `${label} — ${formatRub(unit)} x${mult} = ${formatRub(total)}`;
          } else {
            li.textContent = `${label} — ${formatRub(total)}`;
          }
        } else {
          li.textContent = label;
        }
        ul.appendChild(li);
      });

      body.appendChild(ul);

      if (typeof b.total_price === "number" && Number.isFinite(b.total_price) && b.total_price > 0) {
        const totalLine = document.createElement("div");
        totalLine.className = "build-total";
        totalLine.textContent = "Итого: " + formatRub(b.total_price);
        body.appendChild(totalLine);
      }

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
          fetchBuilds();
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

document.addEventListener("DOMContentLoaded", fetchBuilds);
