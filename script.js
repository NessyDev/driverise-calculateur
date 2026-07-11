const prixInput = document.getElementById('prix');
const netInput = document.getElementById('net');
const coursesInput = document.getElementById('courses');
const calculerBtn = document.getElementById('calculer');
const errorMessage = document.getElementById('error-message');
const resultCard = document.getElementById('result');
const whatsappCta = document.getElementById('whatsapp-cta');

const formatEuro = (value) => Math.round(value).toLocaleString('fr-FR');

function calculer() {
  const prix = Number(prixInput.value);
  const net = Number(netInput.value);
  const courses = Number(coursesInput.value);

  if (!(prix > 0) || !(net >= 0) || net > prix || !(courses > 0)) {
    errorMessage.hidden = false;
    resultCard.hidden = true;
    return;
  }
  errorMessage.hidden = true;

  const perteCourse = prix - net;
  const pertePct = (perteCourse / prix) * 100;
  const perteSemaine = perteCourse * courses;
  const perteMois = perteSemaine * 52 / 12;
  const perteAn = perteSemaine * 52;

  document.getElementById('perte-course').textContent = formatEuro(perteCourse);
  document.getElementById('perte-pct').textContent = Math.round(pertePct);
  document.getElementById('perte-semaine').textContent = formatEuro(perteSemaine);
  document.getElementById('perte-mois').textContent = formatEuro(perteMois);
  document.getElementById('perte-an').textContent = formatEuro(perteAn);

  const message = `Bonjour, mon calcul montre que je perds environ ${formatEuro(perteAn)}€ par an avec les plateformes. Je veux en savoir plus sur comment travailler en direct avec Driverise.`;
  whatsappCta.href = `https://wa.me/33759949984?text=${encodeURIComponent(message)}`;

  resultCard.hidden = false;
  resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

calculerBtn.addEventListener('click', calculer);
