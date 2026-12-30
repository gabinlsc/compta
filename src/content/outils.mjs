// Outils du site. « pret: true » = page publiée (et lien actif). Les autres sont annoncés « Bientôt », sans lien. « court » = nom écrit sur le compartiment de la boîte.
export const OUTILS = [
  { slug: 'facture-auto-entrepreneur', titre: 'Devis et factures', resume: 'Créez un devis, une facture, un acompte ou un avoir avec toutes les mentions obligatoires, puis imprimez-le en PDF.', pret: true },
  { slug: 'simulateur-revenu-net', titre: 'Simulateur : combien me reste-t-il ?', court: 'Revenu net', resume: 'Estimez vos cotisations et votre revenu net à partir de votre chiffre d’affaires et de votre activité.', pret: true },
  { slug: 'calendrier-echeances', titre: 'Calendrier des échéances', resume: 'Téléchargez un fichier .ics avec vos dates de déclaration et de paiement, rappels compris.', pret: true },
  { slug: 'tarif-journalier', titre: 'Tarif journalier (TJM) et horaire', court: 'Tarif journalier', resume: 'Calculez le tarif dont vous avez besoin pour atteindre votre revenu net visé.', pret: true },
  { slug: 'livre-des-recettes', titre: 'Livre des recettes', resume: 'Suivez vos encaissements, votre plafond de chiffre d’affaires et exportez le tout en CSV.', pret: true },
  { slug: 'registre-rgpd', titre: 'Registre RGPD simplifié', court: 'Registre RGPD', resume: 'Remplissez le registre de vos traitements de données personnelles à partir de modèles courants, et imprimez-le.', pret: true },
  { slug: 'mentions-legales-site', titre: 'Mentions légales et confidentialité de site', court: 'Mentions légales de site', resume: 'Générez les mentions légales et la politique de confidentialité de votre site vitrine, prêtes à copier.', pret: true },
  { slug: 'comparateur-statuts', titre: 'Comparateur de statuts', resume: 'Micro-entreprise, EURL ou SASU : un comparatif clair, sans promesse de revenu.', pret: true },
];
