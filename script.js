const aInput = document.getElementById("a");
const bInput = document.getElementById("b");
const resultEl = document.getElementById("result");

function sum(a, b) {
  return a + b;
}

function diff(a, b) {
  return a - b;
}

function prod(a, b) {
  return a * b;
}

function div(a, b) {
  return a / b;
}

function normalizeNumber(raw) {
  // Если ввод с запятой: "2,5" -> "2.5"
  const normalized = String(raw).trim().replace(",", ".");
  if (normalized === "") return { ok: false };
  const n = Number(normalized);
  if (!Number.isFinite(n)) return { ok: false };
  return { ok: true, value: n };
}

function readInputs() {
  const a = normalizeNumber(aInput.value);
  const b = normalizeNumber(bInput.value);

  if (!a.ok || !b.ok) {
    return {
      ok: false,
      error: "Ошибка: введите числа.",
    };
  }

  return { ok: true, a: a.value, b: b.value };
}

function setResult(text, isError = false) {
  resultEl.textContent = text;
  resultEl.classList.toggle("is-error", isError);
}

function formatNumber(n) {
  // Не показывать "-0"
  if (Object.is(n, -0)) return "0";
  return String(n);
}

document.querySelector(".actions").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-op]");
  if (!btn) return;

  const inputs = readInputs();
  if (!inputs.ok) {
    setResult(inputs.error, true);
    return;
  }

  const { a, b } = inputs;
  const op = btn.dataset.op;

  if (op === "sum") {
    setResult(formatNumber(sum(a, b)));
    return;
  }

  if (op === "diff") {
    setResult(formatNumber(diff(a, b)));
    return;
  }

  if (op === "prod") {
    setResult(formatNumber(prod(a, b)));
    return;
  }

  if (op === "div") {
    if (b === 0) {
      setResult("Ошибка: деление на 0 невозможно.", true);
      return;
    }
    setResult(formatNumber(div(a, b)));
  }
});

// Сброс ошибки при новом вводе
[aInput, bInput].forEach((el) => {
  el.addEventListener("input", () => {
    if (resultEl.classList.contains("is-error")) setResult("—", false);
  });
});
