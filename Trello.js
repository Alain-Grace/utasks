
function creatUser() {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const name = document.getElementById("nom").value;
  console.log(typeof name);

  const init = {
    method: 'POST',
    headers: myHeaders,
    body: JSON.stringify({ "username": name })
  };

  async function envoyer() {
    try {
      const response = await fetch('https://utasks-026af75f15a3.herokuapp.com/api/users/register', init);
      const data = await response.json();
      console.log("Réponse brute :", data);

      if (data.success) {
        alert("Utilisateur créé avec succès: " + data.message);
        localStorage.setItem(data.data.username, data.data.id);
        window.location.href = 'index.html';
      } else if (Array.isArray(data.errors) && data.errors.length > 0) {
        console.log("Erreur :", data.errors[0].message);
        alert("Erreur : " + data.errors[0].message);
      } else {
        alert("Une erreur inconnue est survenue.");
      }
    } catch (error) {
      alert("Erreur réseau ou serveur");
      console.error(error);
    }
  }

  envoyer();
}

function connexionUser() {
  const name = document.getElementById("nomConnexion").value;
  const idUser = localStorage.getItem(name);
  console.log(idUser);
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'GET',
    headers: myHeaders,
  };

  async function envoyer() {
    try {
      console.log("15");
      const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/users/${idUser}`, init);
      console.log("16");
      const data = await response.json();
      console.log("Réponse brute :", data);
      console.log("17");
      if (data.success) {
        console.log("2");
        if (data.data.username === name) {
          console.log("3");
          alert("Bienvenue " + name);
          sessionStorage.setItem("id", data.data.id);
          window.location.href = 'Utilisateur.html';
        }
      } else if (Array.isArray(data.errors) && data.errors.length > 0) {
        console.log("Erreur :", data.errors[0].message);
        alert("Erreur : " + data.errors[0].message);
      } else {
        alert("Une erreur inconnue est survenue.");
      }
    } catch (error) {
      alert("Erreur réseau ou serveur");
      console.error(error);
    }
  }
  envoyer();

}
function afficherFormulaire() {
  document.getElementById("formulaireTableau").style.display = "Block";
  document.getElementById("formulaireListe").style.display = "none";
  document.getElementById("formulaireCarte").style.display = "none";
  document.getElementById("selectTableaux").style.display = "none";
}
function afficherFormulaireListe() {
  document.getElementById("formulaireListe").style.display = "Block";
  document.getElementById("formulaireTableau").style.display = "none";
  document.getElementById("formulaireCarte").style.display = "none";
  document.getElementById("selectTableaux").style.display = "none";
}

function creerTableau() {
  const nomTableau = document.getElementById("nomTableau").value;
  const descriptionTableau = document.getElementById("description").value;
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'POST',
    headers: myHeaders,
    body: JSON.stringify(
      {
        "name": nomTableau,
        "description": descriptionTableau,
        "userId": sessionStorage.getItem("id")
      })
  };

  async function envoyer() {
    try {
      const response = await fetch('https://utasks-026af75f15a3.herokuapp.com/api/boards', init);
      const data = await response.json();
      console.log("Réponse brute :", data);

      if (data.success) {
        alert(data.message);
        localStorage.setItem(data.data.name, data.data.id);

        const tableauContainer = document.getElementById("tableau");
        tableauContainer.innerHTML = '';
        const title = document.createElement('h1');
        title.textContent = `Tableau: ${data.data.name}`;
        tableauContainer.appendChild(title);

        document.getElementById("formulaireTableau").style.display = "none";
        sessionStorage.setItem("boardId", data.data.id);
      } else if (Array.isArray(data.errors) && data.errors.length > 0) {
        console.log("Erreur :", data.errors[0].message);
        alert("Erreur : " + data.errors[0].message);
      } else {
        alert("Une erreur inconnue est survenue.");
      }
    } catch (error) {
      alert("Erreur réseau ou serveur");
      console.error(error);
    }
  }

  envoyer();
}

function afficherFormulaireCarte() {
  document.getElementById("formulaireCarte").style.display = "Block";
  document.getElementById("formulaireTableau").style.display = "none";
  document.getElementById("formulaireListe").style.display = "none";
  document.getElementById("selectTableaux").style.display = "none";
}

function creerCarte() {
  const nomCarte = document.getElementById("nomCarte").value;
  const descriptionCarte = document.getElementById("descriptionCarte").value;
  const priorite = document.getElementById("priorite").value;
  const date = document.getElementById("remise").value
  if (!descriptionCarte) {
    alert("La description de la carte ne peut pas être vide. Veuillez la remplir.");
    return; 
  }
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'POST',
    headers: myHeaders,
    body: JSON.stringify(
      {
        "title": nomCarte,
        "description": descriptionCarte,
        "listId": sessionStorage.getItem("listId"),
        "dueDate": date,
        "priority": priorite
      })
  };

  async function envoyer() {
    try {
      const response = await fetch('https://utasks-026af75f15a3.herokuapp.com/api/cards', init);
      const data = await response.json();
      console.log("Réponse brute :", data);

      if (data.success) {
        alert(data.message);
        localStorage.setItem(data.data.title, data.data.id);
        const div = document.createElement("div");
        div.innerHTML = `
                <h3>${data.data.title}</h3>
                <p>Description: ${data.data.description || 'N/A'}</p>
                <p>Priorité: ${data.data.priority || 'Non définie'}</p>
                <p>Remise: ${data.data.dueDate ? new Date(data.data.dueDate).toLocaleString() : 'N/A'}</p>
            `;
        div.id = data.data.id;

        div.className = "cartes";
        document.getElementById(sessionStorage.getItem("listId")).appendChild(div);
        document.getElementById("formulaireCarte").style.display = "none";
        sessionStorage.setItem("carteId", data.data.id);
      } else if (Array.isArray(data.errors) && data.errors.length > 0) {
        console.log("Erreur :", data.errors[0].message);
        alert("Erreur : " + data.errors[0].message);
      } else {
        alert("Une erreur inconnue est survenue.");
      }
    } catch (error) {
      alert("Erreur réseau ou serveur");
      console.error(error);
    }
  }

  envoyer();
}

function creerListe() {
  const nomListe = document.getElementById("nomListe").value;
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'POST',
    headers: myHeaders,
    body: JSON.stringify(
      {
        "name": nomListe,
        "boardId": sessionStorage.getItem("boardId")
      })
  };


  async function envoyer() {
    try {
      const response = await fetch('https://utasks-026af75f15a3.herokuapp.com/api/lists', init);
      const data = await response.json();
      console.log("Réponse brute :", data);

      if (data.success) {
        alert(data.message);
        localStorage.setItem(data.data.name, data.data.id);
        sessionStorage.setItem("listId", data.data.id);

        
        const div = document.createElement("div");
        const listeTitle = document.createElement("h2");
        listeTitle.textContent = data.data.name;
        div.appendChild(listeTitle);
        div.id = data.data.id;
        div.className = "listes";

        
        div.setAttribute('draggable', 'true');
        div.addEventListener('dragstart', (e) => dragStart(e, false));
        div.addEventListener('dragover', dragOver);
        div.addEventListener('dragleave', dragLeave);
        div.addEventListener('dragenter', dragEnter);
        div.addEventListener('dragend', dragEnd);
        div.addEventListener('drop', handleDrop);

        
        const boardId = sessionStorage.getItem("boardId");
        const listActionsDiv = document.createElement('div');
        const btnModifierListe = document.createElement('button');
        btnModifierListe.textContent = "✏️";
        btnModifierListe.onclick = () => afficherFormulaireModificationListe(data.data.id, data.data.name, boardId);
        listActionsDiv.appendChild(btnModifierListe);

        const btnSupprimerListe = document.createElement('button');
        btnSupprimerListe.textContent = "❌";
        btnSupprimerListe.onclick = () => supprimerListe(data.data.id, data.data.name);
        listActionsDiv.appendChild(btnSupprimerListe);
        div.appendChild(listActionsDiv);

        
        const bouton = document.createElement("button");
        bouton.textContent = "+ Ajouter une carte";
        bouton.onclick = () => afficherFormulaireCarte();
        div.appendChild(bouton);

        
        let listesContainer = document.getElementById("listes-container");

        
        if (!listesContainer) {
          listesContainer = document.createElement('div');
          listesContainer.id = 'listes-container';
          document.getElementById("tableau").appendChild(listesContainer);
        }

        
        listesContainer.appendChild(div);
        document.getElementById("formulaireListe").style.display = "none";

      } else if (Array.isArray(data.errors) && data.errors.length > 0) {
        console.log("Erreur :", data.errors[0].message);
        alert("Erreur : " + data.errors[0].message);
      } else {
        alert("Une erreur inconnue est survenue.");
      }
    } catch (error) {
      alert("Erreur réseau ou serveur");
      console.error(error);
    }
  }

  envoyer();
}
function choix(tableaux) {
  let container = document.getElementById("option"); 
  let listeDeroulante = document.getElementById("selectTableaux");

  
  if (listeDeroulante) {
    listeDeroulante.remove();
    
    let boutonOuvrir = document.getElementById("btnOuvrirTableau");
    if (boutonOuvrir) boutonOuvrir.remove();
  }

  
  listeDeroulante = document.createElement("select");
  listeDeroulante.id = "selectTableaux";
  listeDeroulante.name = "tableauSelectionne";

  
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Sélectionnez un tableau...";
  defaultOption.disabled = true;
  defaultOption.selected = true;
  listeDeroulante.appendChild(defaultOption);

  
  tableaux.forEach(tableau => {
    const option = document.createElement("option");
    option.value = tableau.id; 
    option.textContent = tableau.name;
    listeDeroulante.appendChild(option);
  });

  
  const boutonOuvrir = document.createElement("button");
  boutonOuvrir.id = "btnOuvrirTableau";
  boutonOuvrir.textContent = "Ouvrir le tableau";
  boutonOuvrir.onclick = ouvrirTableauSelectionne; 

  
  container.appendChild(listeDeroulante);
  container.appendChild(boutonOuvrir);
}

async function supprimerTableau(boardId, boardName) {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer le tableau "${boardName}" ? Cette action est irréversible.`)) {
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const init = {
    method: 'DELETE',
    headers: myHeaders,
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/boards/${boardId}`, init);

    if (response.ok) {
      alert(`Tableau "${boardName}" supprimé avec succès.`);
      
      document.getElementById("tableau").innerHTML = '';
      sessionStorage.removeItem("boardId");
      afficherChoix();
    } else {
      const data = await response.json();
      alert("Erreur lors de la suppression du tableau: " + (data.errors ? data.errors[0].message : "Inconnue"));
    }
  } catch (error) {
    alert("Erreur réseau ou serveur lors de la suppression du tableau.");
    console.error(error);
  }
}


function afficherFormulaireModification(boardId, currentName, currentDescription) {
  
  document.getElementById("formulaireTableau").style.display = "none";
  document.getElementById("formulaireListe").style.display = "none";
  document.getElementById("formulaireCarte").style.display = "none";

  
  const formulaireModification = document.getElementById("formulaireModificationTableau");

  
  document.getElementById("nomTableauModification").value = currentName;
  document.getElementById("descriptionModification").value = currentDescription;

  
  const boutonValider = document.getElementById("validerModification");
  
  boutonValider.onclick = null;
  
  boutonValider.onclick = () => modifierTableau(boardId);

  formulaireModification.style.display = "Block";
}


async function modifierTableau(boardId) {
  const nomTableau = document.getElementById("nomTableauModification").value;
  const descriptionTableau = document.getElementById("descriptionModification").value;

  if (!nomTableau) {
    alert("Le nom du tableau ne peut pas être vide.");
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'PUT', 
    headers: myHeaders,
    body: JSON.stringify({
      "name": nomTableau,
      "description": descriptionTableau
    })
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/boards/${boardId}`, init);
    const data = await response.json();

    if (data.success) {
      alert("Tableau modifié avec succès.");
      
      document.getElementById("formulaireModificationTableau").style.display = "none";
      
      
      await ouvrirTableauSelectionne(boardId, nomTableau);
    } else {
      alert("Erreur lors de la modification du tableau: " + (data.errors ? data.errors[0].message : "Inconnue"));
    }
  } catch (error) {
    alert("Erreur réseau ou serveur lors de la modification du tableau.");
    console.error(error);
  }
}



async function ouvrirTableauSelectionne() {
  const select = document.getElementById("selectTableaux");
  
  
  let boardId = select ? select.value : sessionStorage.getItem("boardId");
  let boardName = select ? select.options[select.selectedIndex].textContent : '';

  if (!boardId) {
    
  }

  
  const boardInfo = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/boards/${boardId}`).then(res => res.json());
  if (!boardInfo.success) {
    alert("Impossible de récupérer les détails du tableau.");
    return;
  }
  boardName = boardInfo.data.name;
  const boardDescription = boardInfo.data.description; 

  sessionStorage.setItem("boardId", boardId);
  const tableauContainer = document.getElementById("tableau");

  
  tableauContainer.innerHTML = '';

  const headerDiv = document.createElement('div');
  headerDiv.style.display = 'flex';
  headerDiv.style.alignItems = 'center';
  headerDiv.style.justifyContent = 'space-between';

  const title = document.createElement('h1');
  title.textContent = `Tableau: ${boardName}`;
  headerDiv.appendChild(title);

  
  const buttonsDiv = document.createElement('div');

  const btnModifier = document.createElement('button');
  btnModifier.textContent = "✏️ Modifier le tableau";
  
  btnModifier.onclick = () => afficherFormulaireModification(boardId, boardName, boardDescription);
  buttonsDiv.appendChild(btnModifier);

  const btnSupprimer = document.createElement('button');
  btnSupprimer.textContent = "❌ Supprimer le tableau";
  
  btnSupprimer.onclick = () => supprimerTableau(boardId, boardName);
  buttonsDiv.appendChild(btnSupprimer);

  headerDiv.appendChild(buttonsDiv);
  tableauContainer.appendChild(headerDiv);

  
  const descriptionElement = document.createElement('p');
  descriptionElement.textContent = `Description : ${boardDescription || 'Non définie'}`;
  tableauContainer.appendChild(descriptionElement);

  
  const listesContainer = document.createElement('div');
  listesContainer.id = 'listes-container';

  
  listesContainer.addEventListener('dragover', dragOver);
  listesContainer.addEventListener('drop', handleDrop);
  tableauContainer.appendChild(listesContainer);

  const listes = await obtenirTables(boardId);

  for (const liste of listes) {

    
    const divListe = document.createElement("div");
    divListe.className = "listes";
    divListe.id = liste.id;

    
    divListe.setAttribute('draggable', 'true');
    divListe.addEventListener('dragstart', (e) => dragStart(e, false)); 
    divListe.addEventListener('dragover', dragOver);
    divListe.addEventListener('dragleave', dragLeave);
    divListe.addEventListener('dragenter', dragEnter);
    divListe.addEventListener('dragend', dragEnd);
    divListe.addEventListener('drop', handleDrop); 
    

    const listeTitle = document.createElement("h2");
    listeTitle.textContent = liste.name;
    divListe.appendChild(listeTitle);

    
    const listActionsDiv = document.createElement('div');
    const btnModifierListe = document.createElement('button');
    btnModifierListe.textContent = "✏️";
    btnModifierListe.onclick = () => afficherFormulaireModificationListe(liste.id, liste.name, boardId); 
    listActionsDiv.appendChild(btnModifierListe);

    const btnSupprimerListe = document.createElement('button');
    btnSupprimerListe.textContent = "❌";
    btnSupprimerListe.onclick = () => supprimerListe(liste.id, liste.name);
    listActionsDiv.appendChild(btnSupprimerListe);

    divListe.appendChild(listActionsDiv);
    

    const boutonAjouterCarte = document.createElement("button");
    boutonAjouterCarte.textContent = "+ Ajouter une carte";
    boutonAjouterCarte.onclick = () => {
      sessionStorage.setItem("listId", liste.id);
      afficherFormulaireCarte();
    };
    divListe.appendChild(boutonAjouterCarte);

    
    const cartes = await obtenirCartes(liste.id);
    for (const carte of cartes) {
      const divCarte = document.createElement("div");
      divCarte.className = "cartes";
      divCarte.id = `card-${carte.id}`;
      divCarte.setAttribute('draggable', 'true');
      divCarte.addEventListener('dragstart', (e) => dragStart(e, true)); 
      divCarte.addEventListener('dragend', dragEnd);

      divCarte.innerHTML = `
                <h3>${carte.title}</h3>
                <p>Description: ${carte.description || 'N/A'}</p>
                <p>Priorité: ${carte.priority || 'Non définie'}</p>
                <p>Remise: ${carte.dueDate ? new Date(carte.dueDate).toLocaleString() : 'N/A'}</p>
                <div class="card-actions">
                    <button onclick="afficherFormulaireModificationCarte(${JSON.stringify(carte).replace(/"/g, '&quot;')})">✏️ Modifier</button>
                    <button onclick="supprimerCarte('${carte.id}', '${carte.title}')">❌ Supprimer</button>
                </div>
            `;

      divListe.appendChild(divCarte);
    }

    listesContainer.appendChild(divListe);
  }
  
  if (select) {
    document.getElementById("selectTableaux").style.display = 'none';
    document.getElementById("btnOuvrirTableau").style.display = 'none';
  }

  alert(`Tableau "${boardName}" (ID: ${boardId}) ouvert avec succès.`);

  document.getElementById("formulaireListe").style.display = "none";
}

function afficherChoix() {
  document.getElementById("formulaireCarte").style.display = "none";
  document.getElementById("formulaireTableau").style.display = "none";
  document.getElementById("formulaireListe").style.display = "none";

  const idUser = sessionStorage.getItem("id");
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'GET',
    headers: myHeaders,
  };

  
  (async function envoyer() {
    try {
      const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/boards/user/${idUser}`, init);
      const data = await response.json();

      if (data.success) {
        
        choix(data.data);
      } else {
        const message = data.errors && data.errors.length > 0 ? data.errors[0].message : "Une erreur inconnue est survenue.";
        console.error("Erreur :", message);
        alert("Erreur : " + message);
      }
    } catch (error) {
      alert("Erreur réseau ou serveur");
      console.error(error);
    }
  })(); 
}

async function obtenirTables(tableauId) {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const init = {
    method: 'GET',
    headers: myHeaders,
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/lists/board/${tableauId}`, init);
    const data = await response.json();

    if (data.success) {
      return data.data; 
    } else {
      console.error("Erreur API listes:", data.errors ? data.errors[0].message : "Inconnue");
      alert("Erreur lors du chargement des listes: " + (data.errors ? data.errors[0].message : "Inconnue"));
      return [];
    }
  } catch (error) {
    console.error("Erreur réseau/serveur listes:", error);
    alert("Erreur réseau ou serveur lors du chargement des listes.");
    return [];
  }
}


async function obtenirCartes(listeId) {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const init = {
    method: 'GET',
    headers: myHeaders,
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/cards/list/${listeId}`, init);
    const data = await response.json();

    if (data.success) {
      return data.data; 
    } else {
      console.error("Erreur API cartes:", data.errors ? data.errors[0].message : "Inconnue");
      
      return [];
    }
  } catch (error) {
    console.error("Erreur réseau/serveur cartes:", error);
    return [];
  }
}


async function supprimerListe(listId, listName) {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer la liste "${listName}" ? Cette action est irréversible.`)) {
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const init = {
    method: 'DELETE',
    headers: myHeaders,
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/lists/${listId}`, init);

    if (response.ok) {
      alert(`Liste "${listName}" supprimée avec succès.`);
      
      document.getElementById(listId).remove();
    } else {
      const data = await response.json();
      alert("Erreur lors de la suppression de la liste: " + (data.errors ? data.errors[0].message : "Inconnue"));
    }
  } catch (error) {
    alert("Erreur réseau ou serveur lors de la suppression de la liste.");
    console.error(error);
  }
}


function afficherFormulaireModificationListe(listId, currentName, boardId) {
  document.getElementById("formulaireTableau").style.display = "none";
  document.getElementById("formulaireListe").style.display = "none";
  document.getElementById("formulaireCarte").style.display = "none";
  document.getElementById("formulaireModificationTableau").style.display = "none";

  const formulaireModification = document.getElementById("formulaireModificationListe");
  document.getElementById("nomListeModification").value = currentName;

  const boutonValider = document.getElementById("validerModificationListe");
  boutonValider.onclick = null;
  boutonValider.onclick = () => modifierListe(listId, boardId);

  formulaireModification.style.display = "Block";
}


async function modifierListe(listId, boardId) {
  const nomListe = document.getElementById("nomListeModification").value;

  if (!nomListe) {
    alert("Le nom de la liste ne peut pas être vide.");
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'PUT',
    headers: myHeaders,
    body: JSON.stringify({
      "name": nomListe,
      "boardId": boardId 
    })
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/lists/${listId}`, init);
    const data = await response.json();

    if (data.success) {
      alert("Liste modifiée avec succès.");
      
      const listeElement = document.getElementById(listId);
      const titreElement = listeElement.querySelector('h2');
      if (titreElement) {
        titreElement.textContent = nomListe;
      }
      document.getElementById("formulaireModificationListe").style.display = "none";
    } else {
      alert("Erreur lors de la modification de la liste: " + (data.errors ? data.errors[0].message : "Inconnue"));
    }
  } catch (error) {
    alert("Erreur réseau ou serveur lors de la modification de la liste.");
    console.error(error);
  }
}


async function supprimerCarte(cardId, cardTitle) {
  if (!confirm(`Êtes-vous sûr de vouloir supprimer la carte "${cardTitle}" ?`)) {
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const init = {
    method: 'DELETE',
    headers: myHeaders,
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/cards/${cardId}`, init);

    if (response.ok) {
      alert(`Carte "${cardTitle}" supprimée avec succès.`);
      
      document.getElementById(`card-${cardId}`).remove();
    } else {
      const data = await response.json();
      alert("Erreur lors de la suppression de la carte: " + (data.errors ? data.errors[0].message : "Inconnue"));
    }
  } catch (error) {
    alert("Erreur réseau ou serveur lors de la suppression de la carte.");
    console.error(error);
  }
}


function afficherFormulaireModificationCarte(card) {
  document.getElementById("formulaireTableau").style.display = "none";
  document.getElementById("formulaireListe").style.display = "none";
  document.getElementById("formulaireCarte").style.display = "none";
  document.getElementById("formulaireModificationTableau").style.display = "none";
  document.getElementById("formulaireModificationListe").style.display = "none";

  const formulaireModification = document.getElementById("formulaireModificationCarte");

  
  document.getElementById("nomCarteModification").value = card.title;
  document.getElementById("descriptionCarteModification").value = card.description || '';
  document.getElementById("prioriteModification").value = card.priority || '';
  document.getElementById("remiseModification").value = card.dueDate ? card.dueDate.substring(0, 16) : '';
  document.getElementById("isCompletedModification").checked = card.isCompleted;

  const boutonValider = document.getElementById("validerModificationCarte");
  boutonValider.onclick = null;
  boutonValider.onclick = () => modifierCarte(card.id, card.listId);

  formulaireModification.style.display = "Block";
}


async function modifierCarte(cardId, listId) {
  const title = document.getElementById("nomCarteModification").value;
  const description = document.getElementById("descriptionCarteModification").value;
  const priority = parseInt(document.getElementById("prioriteModification").value);
  const dueDate = document.getElementById("remiseModification").value ? new Date(document.getElementById("remiseModification").value).toISOString() : null;
  const isCompleted = document.getElementById("isCompletedModification").checked;

  if (!title || !description) {
    alert("Le titre et la description de la carte ne peuvent pas être vides.");
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  const init = {
    method: 'PUT',
    headers: myHeaders,
    body: JSON.stringify({
      title: title,
      description: description,
      listId: listId, 
      dueDate: dueDate,
      priority: priority,
      isCompleted: isCompleted
    })
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/cards/${cardId}`, init);
    const data = await response.json();

    if (data.success) {
      alert("Carte modifiée avec succès.");
      document.getElementById("formulaireModificationCarte").style.display = "none";

      
      const divCarte = document.getElementById(`card-${cardId}`);
      if (divCarte) {
        divCarte.innerHTML = `
                    <h3>${data.data.title}</h3>
                    <p>Description: ${data.data.description || 'N/A'}</p>
                    <p>Priorité: ${data.data.priority || 'Non définie'}</p>
                    <p>Remise: ${data.data.dueDate ? new Date(data.data.dueDate).toLocaleString() : 'N/A'}</p>
                    <p style="font-weight: bold; color: ${data.data.isCompleted ? 'green' : 'red'};">Statut: ${data.data.isCompleted ? 'Terminée' : 'En cours'}</p>
                    <div class="card-actions">
                        <button onclick="afficherFormulaireModificationCarte(${JSON.stringify(data.data).replace(/"/g, '&quot;')})">✏️ Modifier</button>
                        <button onclick="supprimerCarte('${data.data.id}', '${data.data.title}')">❌ Supprimer</button>
                    </div>
                `;
      }

    } else {
      alert("Erreur lors de la modification de la carte: " + (data.errors ? data.errors[0].message : "Inconnue"));
    }
  } catch (error) {
    alert("Erreur réseau ou serveur lors de la modification de la carte.");
    console.error(error);
  }
}


let elementEnCoursDeGlissement = null;
let estUneCarte = false; 




function dragStart(e, isCard) {
  elementEnCoursDeGlissement = e.currentTarget;
  estUneCarte = isCard;
  e.dataTransfer.effectAllowed = 'move';
  
  e.dataTransfer.setData('text/plain', e.currentTarget.id);
  setTimeout(() => {
    e.currentTarget.style.opacity = '0.4'; 
  }, 0);
}


function dragOver(e) {
  e.preventDefault(); 
  e.dataTransfer.dropEffect = 'move';
}


function dragEnter(e) {
  e.preventDefault();
  const cible = e.currentTarget;
  if (estUneCarte) {
    
    if (cible.classList.contains('listes')) {
      cible.style.backgroundColor = '#d3d3d3';
    }
  } else {
    
    if (cible.classList.contains('listes') && cible !== elementEnCoursDeGlissement) {
      cible.style.border = '2px dashed #0056b3';
    }
  }
}


function dragLeave(e) {
  const cible = e.currentTarget;
  if (cible.classList.contains('listes')) {
    cible.style.backgroundColor = '#ebecf0'; 
    cible.style.border = 'none';
  }
}


function dragEnd(e) {
  e.currentTarget.style.opacity = '1';
  
  document.querySelectorAll('.listes').forEach(list => {
    list.style.backgroundColor = '#ebecf0';
    list.style.border = 'none';
  });
}




async function handleDrop(e) {
  e.preventDefault();
  const dropTarget = e.currentTarget;

  
  dropTarget.style.backgroundColor = '#ebecf0';
  dropTarget.style.border = 'none';

  if (!elementEnCoursDeGlissement) return;

  if (estUneCarte) {
    
    const nouvelleListId = dropTarget.id;
    const cardId = elementEnCoursDeGlissement.id.replace('card-', '');

    if (nouvelleListId) {
      
      dropTarget.appendChild(elementEnCoursDeGlissement);

      
      await deplacerCarteAPI(cardId, nouvelleListId);
    }

  } else {
    
    const container = document.getElementById('listes-container');

    if (dropTarget.classList.contains('listes')) {
      
      container.insertBefore(elementEnCoursDeGlissement, dropTarget);
      
      
    }
  }

  elementEnCoursDeGlissement = null;
}


async function deplacerCarteAPI(cardId, nouvelleListId) {
  
  

  
  const cardResponse = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/cards/${cardId}`);
  const cardData = await cardResponse.json();

  if (!cardData.success) {
    alert("Erreur: Impossible de récupérer les données de la carte pour la déplacer.");
    return;
  }
  const currentCard = cardData.data;

  
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const init = {
    method: 'PUT',
    headers: myHeaders,
    body: JSON.stringify({
      title: currentCard.title,
      description: currentCard.description,
      listId: nouvelleListId, 
      dueDate: currentCard.dueDate,
      priority: currentCard.priority,
      isCompleted: currentCard.isCompleted
    })
  };

  try {
    const response = await fetch(`https://utasks-026af75f15a3.herokuapp.com/api/cards/${cardId}`, init);
    if (response.ok) {
      
      console.log(`Carte ${cardId} déplacée vers la liste ${nouvelleListId} (API OK)`);
    } else {
      alert("Erreur API : La carte a été déplacée dans le DOM, mais la mise à jour API a échoué.");
    }
  } catch (error) {
    console.error("Erreur réseau/serveur lors du déplacement de la carte.", error);
  }
}
