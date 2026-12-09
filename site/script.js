// Terminal easter egg: press ~ (or the >_ button) to open.
const term = document.getElementById('terminal');
const out = document.getElementById('term-out');
const form = document.getElementById('term-form');
const input = document.getElementById('term-input');
const history = [];
let histPos = 0;

const commands = {
  help: () => `available commands:
  whoami              who is this guy
  ls                  list sections
  kubectl get skills  what I work with
  projects            DevOps projects
  side-quests         fun stuff
  contact             how to reach me
  cv                  open my CV
  clear               clear the screen
  exit                close the terminal`,
  whoami: () => 'Denis Sazonov\nQA Engineer → DevOps Engineer\nAugsburg, Germany · open to relocation',
  ls: () => 'devops/  qa/  side-quests/  contact.txt  cv.pdf',
  'kubectl get skills': () => `NAME          STATUS    AGE
kubernetes    Running   homelab
terraform     Running   aws
ansible       Running   -
linux         Running   daily
docker        Running   -
ci-cd         Running   -
prometheus    Running   -
playwright    Running   years
selenium      Running   years
python        Running   years`,
  projects: () => `k8s-homelab              HA Kubernetes from scratch (kubeadm)
meme-o-pedia             Go app on k8s: Postgres, Redis, S3, Grafana, HPA
terraform-lab            AWS EC2 with Terraform
helloflaskapp            Flask → Docker → Docker Hub
comment-wall             live Flask app: CI, Playwright, k8s manifests
hermes-railway-template  AI agent deploy to Railway, IaC
→ scroll to #devops for links`,
  'side-quests': () => 'return-home  quiz  AI-telegram-bot  Video_GREP  afk_idle',
  contact: () => 'LinkedIn: linkedin.com/in/denisazonov\nGitHub:   github.com/3dendroid',
  cv: () => { window.open('cv.pdf', '_blank'); return 'opening cv.pdf ...'; },
  'sudo hire-me': () => '[sudo] password for recruiter: ********\nPermission granted. Let\'s talk → contact',
  'rm -rf /': () => 'nice try. this site is immutable and redeployed by CI anyway.',
  clear: () => { out.textContent = ''; return null; },
  exit: () => { closeTerm(); return null; },
};

function print(text, cls) {
  const line = document.createElement('div');
  if (cls) line.className = cls;
  line.textContent = text;
  out.appendChild(line);
  out.scrollTop = out.scrollHeight;
}

function run(raw) {
  const cmd = raw.trim().replace(/\s+/g, ' ');
  print(`$ ${raw}`, 'in');
  if (!cmd) return;
  const fn = commands[cmd] || commands[cmd.toLowerCase()];
  if (fn) {
    const result = fn();
    if (result) print(result);
  } else if (cmd.startsWith('sudo')) {
    print('denis is not in the sudoers file. try: sudo hire-me', 'err');
  } else {
    print(`command not found: ${cmd}. type 'help'`, 'err');
  }
}

function openTerm() {
  term.hidden = false;
  if (!out.textContent) print("Welcome! Type 'help' to see commands.");
  input.focus();
}
function closeTerm() { term.hidden = true; }

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value.trim()) history.push(input.value);
  histPos = history.length;
  run(input.value);
  input.value = '';
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && histPos > 0) { input.value = history[--histPos]; e.preventDefault(); }
  if (e.key === 'ArrowDown') { histPos = Math.min(histPos + 1, history.length); input.value = history[histPos] || ''; }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !term.hidden) return closeTerm();
  if (e.key !== '~' && e.key !== '`') return;
  // ~ toggles the terminal, also while typing in it; other inputs keep the key.
  const inOtherInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && document.activeElement !== input;
  if (!inOtherInput) {
    e.preventDefault();
    term.hidden ? openTerm() : closeTerm();
  }
});

document.querySelectorAll('[data-open-terminal]').forEach((b) => b.addEventListener('click', openTerm));
document.querySelectorAll('[data-close-terminal]').forEach((b) => b.addEventListener('click', closeTerm));
