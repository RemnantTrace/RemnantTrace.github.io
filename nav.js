const teamButton = document.querySelector('.team-toggle');

function setTeamMenu(open) {
  teamButton.setAttribute('aria-expanded', String(open));
}

teamButton.addEventListener('click', () => {
  setTeamMenu(teamButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.team-nav') || event.target.closest('.team-menu')) {
    setTeamMenu(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setTeamMenu(false);
  }
});

function openPerson() {
  const people = document.querySelectorAll('.person');
  const chosen = [...people].find((person) => `#${person.id}` === location.hash);

  if (chosen) {
    people.forEach((person) => { person.open = person === chosen; });
    chosen.scrollIntoView({ block: 'start' });
  }
}

window.addEventListener('hashchange', openPerson);
openPerson();
