// Grille indicative des frais de port, France métropolitaine.
// Pour mettre à jour : modifier les prix ci-dessous (et la date "source").
// Sources : mondialrelay.fr/envoi-de-colis/tarifs-expeditions/ et laposte.fr/tarifs-postaux-colis

export type Ligne = { poids: string; relais: string; domicile: string };

export const mondialRelay = {
  nom: "Mondial Relay",
  source: "tarifs en vigueur depuis le 15 juin 2026",
  delai: "3 à 5 jours ouvrés",
  lignes: [
    { poids: "Jusqu’à 500 g", relais: "4,15 €", domicile: "7,49 €" },
    { poids: "Jusqu’à 1 kg", relais: "5,99 €", domicile: "9,49 €" },
    { poids: "Jusqu’à 2 kg", relais: "7,99 €", domicile: "10,99 €" },
    { poids: "Jusqu’à 3 kg", relais: "7,99 €", domicile: "16,39 €" },
    { poids: "Jusqu’à 5 kg", relais: "15,99 €", domicile: "16,39 €" },
    { poids: "Jusqu’à 10 kg", relais: "15,99 €", domicile: "24,99 €" },
    { poids: "Jusqu’à 25 kg", relais: "25,99 €", domicile: "42,99 €" },
  ] as Ligne[],
};

export const colissimo = {
  nom: "Colissimo (La Poste)",
  source: "tarifs 2027",
  lignes: [
    { poids: "Jusqu’à 500 g", relais: "7,29 €", domicile: "7,99 €" },
    { poids: "Jusqu’à 1 kg", relais: "9,39 €", domicile: "10,09 €" },
    { poids: "Jusqu’à 2 kg", relais: "11,09 €", domicile: "11,79 €" },
    { poids: "Jusqu’à 5 kg", relais: "17,59 €", domicile: "18,29 €" },
    { poids: "Jusqu’à 10 kg", relais: "—", domicile: "26,69 €" },
    { poids: "Jusqu’à 30 kg", relais: "—", domicile: "41,79 €" },
  ] as Ligne[],
};

export const fraisDePortDes = mondialRelay.lignes[0].relais;
