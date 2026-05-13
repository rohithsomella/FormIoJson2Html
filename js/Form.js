function togglePanel(id, iconId) {

  let el = document.getElementById(id);

  if (!el) return;

  let icon = document.getElementById(iconId);

  if (el.style.display === "none") {

    el.style.display = "block";

    if (icon) {
      icon.innerHTML = "-";
    }

  } else {

    el.style.display = "none";

    if (icon) {
      icon.innerHTML = "+";
    }

  }

}
function showTab(id, index) {

  let i = 0;

  while (true) {

    let tab = document.getElementById(id + "_tab_" + i);
    let btn = document.getElementById(id + "_btn_" + i);

    if (!tab) break;

    tab.classList.remove("active");

    if (btn) btn.classList.remove("active");

    i++;
  }

  let activeTab = document.getElementById(id + "_tab_" + index);
  let activeBtn = document.getElementById(id + "_btn_" + index);

  if (activeTab) activeTab.classList.add("active");
  if (activeBtn) activeBtn.classList.add("active");

}
function addRow(btn) {

  let table = btn.closest("table");

  let tbody = table.querySelector("tbody");

  let first = tbody.querySelector("tr");

  let clone = first.cloneNode(true);

  clone.querySelectorAll("input,textarea,select").forEach(i => {
    i.value = "";
    i.checked = false;
  });

  clone.querySelector("button").disabled = false;

  tbody.appendChild(clone);
}


function removeRow(btn) {

  let row = btn.closest("tr");

  let tbody = row.parentNode;

  if (tbody.children.length <= 1) return;

  row.remove();
}

function populateGrid(key, arr) {

  const table = document.querySelector(`table[data-grid="${key}"]`);
  if (!table || !Array.isArray(arr)) return false;

  const tbody = table.querySelector("tbody");
  if (!tbody) return false;

  const template = tbody.querySelector("tr");
  if (!template) return false;

  tbody.innerHTML = "";

  arr.forEach((item, index) => {

    let row = template.cloneNode(true);

    row.querySelectorAll("input,textarea,select").forEach(el => {
      if (el.type === "checkbox" || el.type === "radio") {
        el.checked = false;
      } else {
        el.value = "";
      }
    });

    Object.keys(item || {}).forEach(k => {

      let value = item[k];

      let el =
        row.querySelector(`[name="${k}"]`) ||
        row.querySelector(`#${k}`);

      if (!el) return;

      if (el.type === "checkbox") {
        if (typeof value === "boolean") {
          el.checked = value;
        } else {
          el.checked = String(el.value) === String(value);
        }
      }
      else if (el.type === "radio") {
        let radio = row.querySelector(
          `input[name="${k}"][value="${value}"]`
        );
        if (radio) radio.checked = true;
      }
      else if (el.tagName === "SELECT") {
        el.value = value;
      }
      else {
        el.value = value ?? "";
      }
    });

    const removeBtn = row.querySelector('button[onclick="removeRow(this)"]');
    if (removeBtn) {
      removeBtn.disabled = index === 0;
    }

    tbody.appendChild(row);
  });

  return true;
}

function populateForm(payload) {
  function loop(obj) {
    Object.keys(obj).forEach(key => {
      let val = obj[key];
      const checkboxGroup = document.querySelectorAll(`input[type="checkbox"][name="${key}"]`);

      if (Array.isArray(val)) {
        if (populateGrid(key, val)) return;

        const selectEl =
          document.querySelector(`select[name="${key}"]`) ||
          document.getElementById(key);

        if (selectEl && selectEl.tagName === "SELECT" && selectEl.multiple) {
          const values = val.map(v => String(v));
          Array.from(selectEl.options).forEach(option => {
            option.selected = values.includes(String(option.value));
          });
          return;
        }

        if (checkboxGroup.length > 0) {
          const values = val.map(v => String(v));
          checkboxGroup.forEach(cb => {
            cb.checked = values.includes(String(cb.value));
          });
        }

        return;
      }

      if (typeof val === "object" && val !== null && !Array.isArray(val)) {
        if (checkboxGroup.length > 0) {
          checkboxGroup.forEach(cb => {
            cb.checked = Boolean(val[cb.value]);
          });
          return;
        }

        loop(val);
        return;
      }

      let el =
        document.getElementById(key) ||
        document.querySelector(`[name="${key}"]`);

      if (!el) return;

      if (el.type === "checkbox") {
        if (typeof val === "boolean") {
          el.checked = val;
        } else {
          el.checked = String(el.value) === String(val);
        }
      }
      else if (el.type === "radio") {
        let radio = document.querySelector(
          `input[name="${key}"][value="${val}"]`
        );

        if (radio) radio.checked = true;
      }
      else if (el.type === "date" || el.type === "datetime-local") {
        if (val) {
          el.value = String(val).substring(0, 16);
        }
      }
      else if (el.tagName === "SELECT") {
        el.value = val;
      }
      else if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.value = val ?? "";
      }
      else if (el.tagName === "CANVAS") {
        if (!val) return;

        let img = new Image();

        img.onload = function () {
          let ctx = el.getContext("2d");
          ctx.clearRect(0, 0, el.width, el.height);
          ctx.drawImage(img, 0, 0, el.width, el.height);
        };

        img.src = val;
      }
    });
  }

  loop(payload);
}

document.addEventListener("DOMContentLoaded", function () {
  const panelHtml = localStorage.getItem("panelHtml");
  if (panelHtml && panelHtml.trim()) {
    document.body.innerHTML = panelHtml;
  }

  const generatedHtml = localStorage.getItem("generatedFormHtml");
  if (generatedHtml && generatedHtml.trim()) {
    document.body.innerHTML += generatedHtml;
  }

  const populateJson = localStorage.getItem("generatedPopulateData");
  if (populateJson && populateJson.trim()) {
    try {
      const payload = JSON.parse(populateJson);
      populateForm(payload);
    } catch (e) {
      // Ignore invalid persisted data and keep rendering the form.
    }
  }
});