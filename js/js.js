
/*
 *   This content is licensed according to the W3C Software License at
 *   https://www.w3.org/Consortium/Legal/2015/copyright-software-and-document
 *
 *   Simple accordion pattern example
 */

// Enable strict mode to catch common coding errors
'use strict';

// Fonction pour créer une instance d'accordéon
function createAccordion(domNode) {
  // Recherche du bouton à l'intérieur de l'accordéon
  const buttonEl = domNode.querySelector('button[aria-expanded]');

  // Obtention de la valeur de l'attribut "aria-controls" du bouton
  const controlsId = buttonEl.getAttribute('aria-controls');

  // Recherche de l'élément de contenu (généralement une section) avec l'ID correspondant
  const contentEl = document.getElementById(controlsId);

  // Détermination de l'état initial de l'accordéon basé sur l'attribut "aria-expanded" du bouton
  let isOpen = buttonEl.getAttribute('aria-expanded') === 'true';

  // Ajout d'un gestionnaire d'événements pour le clic sur le bouton
  buttonEl.addEventListener('click', () => {
    // Inversion de l'état de l'accordéon
    isOpen = !isOpen;

    // Mise à jour de l'attribut "aria-expanded" du bouton
    buttonEl.setAttribute('aria-expanded', `${isOpen}`);

    // Affichage ou masquage du contenu en fonction de l'état
    if (isOpen) {
      contentEl.removeAttribute('hidden');
    } else {
      contentEl.setAttribute('hidden', '');
    }
  });

  // Méthodes publiques pour ouvrir et fermer l'accordéon
  return {
    open: () => {
      isOpen = true;
      buttonEl.setAttribute('aria-expanded', 'true');
      contentEl.removeAttribute('hidden');
    },
    close: () => {
      isOpen = false;
      buttonEl.setAttribute('aria-expanded', 'false');
      contentEl.setAttribute('hidden', '');
    }
  };
}

// Initialisation des accordéons en sélectionnant tous les éléments avec les classes 'accordion' et 'h3'
const accordions = document.querySelectorAll('.accordion h3');

// Création et initialisation d'une instance d'accordéon pour chaque élément sélectionné
accordions.forEach((accordionEl) => {
  createAccordion(accordionEl);
});

