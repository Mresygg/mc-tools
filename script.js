const form = document.getElementById("give-form");
const output = document.getElementById("command-output");
const copyButton = document.getElementById("copy-btn");
const toast = document.getElementById("toast");

const fields = {
  target: document.getElementById("target"),
  item: document.getElementById("item"),
  count: document.getElementById("count"),
  nbt: document.getElementById("nbt")
};

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1400);
}

function buildGiveCommand() {
  const target = fields.target.value.trim() || "@p";
  const item = fields.item.value.trim();
  const count = Math.max(1, parseInt(fields.count.value, 10) || 1);
  const nbt = fields.nbt.value.trim();

  if (!item) {
    return "/give @p minecraft:diamond 1";
  }

  const base = `/give ${target} ${item} ${count}`;
  return nbt ? `${base} ${nbt}` : base;
}

function renderCommand() {
  const command = buildGiveCommand();
  output.textContent = command;
  return command;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderCommand();
  showToast("命令生成成功");
});

Object.values(fields).forEach((input) => {
  input.addEventListener("input", () => {
    renderCommand();
  });
});

copyButton.addEventListener("click", async () => {
  const command = renderCommand();

  try {
    await navigator.clipboard.writeText(command);
    copyButton.classList.remove("copied");
    void copyButton.offsetWidth;
    copyButton.classList.add("copied");
    showToast("已复制到剪贴板");
  } catch {
    showToast("复制失败，请手动复制");
  }
});

renderCommand();
