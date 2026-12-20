// An explicit button keeps the Enter key used by Chinese IMEs from accepting a name.
export function namePrompt(root: HTMLElement, confirm: (name: string) => void) {
  const limit = 6;
  const letters = new Intl.Segmenter("zh-Hant", { granularity: "grapheme" });
  const prompt = document.createElement("div");
  prompt.className = "name-prompt";
  prompt.hidden = true;
  prompt.innerHTML = `<label for="hero-name">我是誰？</label>
    <div><span class="name-field">
      <input id="hero-name" type="text" autocomplete="off" aria-describedby="name-count"
        spellcheck="false" placeholder="輸入名字" required>
      <small id="name-count"></small></span>
      <button type="button" disabled>確認</button></div>`;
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
  input.oninput = (event) => {
    if (!(event instanceof InputEvent && event.isComposing)) update();
  };
  input.addEventListener("compositionend", update);

  // Mobile keyboards can shrink only the visual viewport, leaving the canvas full size.
  const viewport = window.visualViewport;
  function fit() {
    if (!viewport) return;
    prompt.style.top = viewport.offsetTop + "px";
    prompt.style.height = viewport.height + "px";
  }
  button.onclick = () => {
    const value = update();
    if (!value || prompt.hidden) return;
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
