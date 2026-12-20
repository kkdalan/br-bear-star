export function namePrompt(root: HTMLElement, confirm: (name: string) => void) {
  const limit = 8;
  const letters = new Intl.Segmenter("zh-Hant", { granularity: "grapheme" });
  const prompt = document.createElement("form");
  prompt.className = "name-prompt";
  prompt.hidden = true;
  prompt.innerHTML = `<label for="hero-name">我是誰？</label>
    <div><span class="name-field">
      <input id="hero-name" type="text" autocomplete="off" aria-describedby="name-count"
        spellcheck="false" enterkeyhint="done" placeholder="輸入名字" required>
      <small id="name-count"></small></span>
      <button type="submit" disabled>確認</button></div>`;
  root.append(prompt);
  const input = prompt.querySelector("input")!;
  const button = prompt.querySelector("button")!;
  const counter = prompt.querySelector("small")!;
  function update() {
    let count = 0;
    let value = "";
    for (const { segment } of letters.segment(input.value.trimStart())) {
      if (count === limit) break;
      value += segment;
      count++;
    }
    if (input.value !== value) input.value = value;
    counter.textContent = count + " / " + limit;
    button.disabled = !value;
    return value.trim();
  }
  // Enter can commit a Chinese IME candidate before it submits the form.
  let composing = false;
  input.addEventListener("compositionstart", () => {
    composing = true;
  });
  input.addEventListener("compositionend", () => {
    composing = false;
    update();
  });
  input.oninput = () => {
    if (!composing) update();
  };

  // Mobile keyboards can shrink only the visual viewport, leaving the canvas full size.
  const viewport = window.visualViewport;
  function fit() {
    if (!viewport) return;
    prompt.style.top = viewport.offsetTop + "px";
    prompt.style.height = viewport.height + "px";
  }
  prompt.onsubmit = (event) => {
    event.preventDefault();
    if (composing || prompt.hidden) return;
    const value = update();
    if (!value) return;
    viewport?.removeEventListener("resize", fit);
    viewport?.removeEventListener("scroll", fit);
    prompt.hidden = true;
    confirm(value);
  };
  return () => {
    update();
    prompt.hidden = false;
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    fit();
    input.focus({ preventScroll: true });
  };
}
