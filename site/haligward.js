// The controls compare documented backends; they never run a command.
const controls = document.querySelector('[data-backend-controls]');
const buttons = Array.from(controls?.querySelectorAll('[data-backend]') ?? []);
const panels = buttons.map((button) =>
  document.getElementById(`backend-panel-${button.dataset.backend}`));

if (controls && buttons.length === 2 && panels.every(Boolean)) {
  const selectBackend = (selected) => {
    buttons.forEach((button, index) => {
      const active = button === selected;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    });
  };

  controls.setAttribute('role', 'tablist');
  buttons.forEach((button, index) => {
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', button.id);
    panels[index].tabIndex = 0;
    button.addEventListener('click', () => selectBackend(button));
    button.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      else return;
      event.preventDefault();
      selectBackend(buttons[next]);
      buttons[next].focus();
    });
  });
  selectBackend(buttons[0]);
  controls.hidden = false;
}
