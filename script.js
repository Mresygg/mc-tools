const generators = {
  give: (form) => {
    const target = form.target.value.trim() || "@p";
    const item = form.item.value.trim();
    const count = Math.max(1, Number(form.count.value) || 1);
    return `/give ${target} ${item} ${count}`;
  },
  summon: (form) => {
    const entity = form.entity.value.trim();
    const coords = form.coords.value.trim() || "~ ~ ~";
    const nbt = form.nbt.value.trim();
    return nbt ? `/summon ${entity} ${coords} ${nbt}` : `/summon ${entity} ${coords}`;
  },
  effect: (form) => {
    const target = form.target.value.trim() || "@p";
    const effect = form.effect.value.trim();
    const seconds = Math.max(1, Number(form.seconds.value) || 30);
    const amplifier = Math.max(0, Number(form.amplifier.value) || 0);
    return `/effect give ${target} ${effect} ${seconds} ${amplifier} true`;
  }
};

document.querySelectorAll(".tool-form").forEach((formNode) => {
  formNode.addEventListener("submit", (event) => {
    event.preventDefault();

    const type = formNode.dataset.tool;
    const command = generators[type]?.(formNode.elements);

    if (!command) return;

    const output = formNode.nextElementSibling.querySelector("code");
    output.textContent = command;
  });
});

document.querySelectorAll("[data-copy]").forEach((copyButton) => {
  copyButton.addEventListener("click", async () => {
    const command = copyButton.parentElement.querySelector("code").textContent;

    try {
      await navigator.clipboard.writeText(command);
      copyButton.textContent = "已复制";
      setTimeout(() => {
        copyButton.textContent = "复制";
      }, 1200);
    } catch {
      copyButton.textContent = "复制失败";
      setTimeout(() => {
        copyButton.textContent = "复制";
      }, 1200);
    }
  });
});
