const coursesInput = document.getElementById('courses');
const tarifInput = document.getElementById('tarif');
const commissionInput = document.getElementById('commission');
const commissionValue = document.getElementById('commission-value');
const calculerBtn = document.getElementById('calculer');
const resultCard = document.getElementById('result');
const whatsappCta = document.getElementById('whatsapp-cta');

const formatEuro = (value) =>
  Math.round(value).toLocaleString('fr-FR');

commissionInput.addEventListener('input', () => {
  commissionValue.textContent = commissionInput.value;
});

function calculer() {
  const courses = Math.max(0, Number(coursesInput.value) || 0);
  const tarif = Math.max(0, Number(tarifInput.value) || 0);
  const commissionPct = Math.max(0, Number(commissionInput.value) || 0) / 100;

  const revenuHebdo = courses * tarif;
  const perteHebdo = revenuHebdo * commissionPct;
  const perteMois = perteHebdo * 4.33;
  const perteAn = perteHebdo * 52;

  document.getElementById('perte-hebdo').textContent = formatEuro(perteHebdo);
  document.getElementById('perte-mois').textContent = formatEuro(perteMois);
  document.getElementById('perte-an').textContent = formatEuro(perteAn);

  const message = `Bonjour, mon calcul montre que je perds environ ${formatEuro(perteAn)}€ par an avec les plateformes. Je veux en savoir plus sur comment travailler en direct avec Driverise.`;
  whatsappCta.href = `https://wa.me/33759949984?text=${encodeURIComponent(message)}`;

  resultCard.hidden = false;
  resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

calculerBtn.addEventListener('click', calculer);
