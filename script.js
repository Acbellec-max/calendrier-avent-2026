const calendrier = document.getElementById("calendar");
const emplacementCases = {
    15:{col:5,row:1},

    3:{col:4,row:2},
    24:{col:6,row:2},

    14:{col:3,row:3},
    21:{col:4,row:3},
    1:{col:5,row:3},
    25:{col:6,row:3},

    5:{col:1,row:4},
    16:{col:3,row:4},
    12:{col:5,row:4},
    18:{col:7,row:4},
    10:{col:9,row:4},

    2:{col:3,row:5},
    23:{col:4,row:5},
    20:{col:7,row:5},

    11:{col:2,row:6},
    17:{col:4,row:6},
    22:{col:6,row:6},
    26:{col:8,row:6},

    6:{col:3,row:7},
    13:{col:6,row:7},

    19:{col:3,row:8},
    27:{col:7,row:8},

    9:{col:5,row:9},

    4:{col:2,row:5},
    7:{col:7,row:2},
    8:{col:5,row:6}
};
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

function formaterDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR");
}

function ouvrirCase(caseData){

    modalBody.innerHTML = "";

    const titre = document.createElement("h2");
    titre.textContent = caseData.titre;

    modalBody.appendChild(titre);

    if(caseData.onglets.length === 1){

        const bloc = document.createElement("div");
        bloc.innerHTML = caseData.onglets[0].contenu;

        modalBody.appendChild(bloc);

    } else {

        const tabs = document.createElement("div");
        tabs.className = "tabs";

        const contenuGlobal = document.createElement("div");

        caseData.onglets.forEach((onglet,index)=>{

            const btn = document.createElement("button");

            btn.className = "tab-btn";
            btn.textContent = onglet.titre;

            const contenu = document.createElement("div");

            contenu.className = "tab-content";
            contenu.innerHTML = onglet.contenu;

            if(index===0){
                btn.classList.add("active");
                contenu.classList.add("active");
            }

            btn.addEventListener("click",()=>{

                document
                    .querySelectorAll(".tab-btn")
                    .forEach(b=>b.classList.remove("active"));

                document
                    .querySelectorAll(".tab-content")
                    .forEach(c=>c.classList.remove("active"));

                btn.classList.add("active");
                contenu.classList.add("active");
            });

            tabs.appendChild(btn);
            contenuGlobal.appendChild(contenu);

        });

        modalBody.appendChild(tabs);
        modalBody.appendChild(contenuGlobal);
    }

    modal.classList.remove("hidden");

    localStorage.setItem(
        "case_" + caseData.numero,
        "ouverte"
    );

    actualiserCases();
}

function actualiserCases(){

    calendrier.innerHTML="";

    const aujourdHui = new Date();

    aujourdHui.setHours(0,0,0,0);

    const ordreAffichage = [
    14, 3, 21, 7, 25, 1, 18, 10, 27,
    5, 16, 2, 23, 12, 8, 20, 4, 26,
    11, 17, 6, 24, 9, 22, 13, 19, 15
];

ordreAffichage.forEach(numero => {

    const caseData =
        casesCalendrier.find(c => c.numero === numero);

        const bouton = document.createElement("button");

        bouton.className = "case";
        bouton.innerHTML = `
    <div style="font-size:1.7rem;">
        ${caseData.numero}
    </div>
`;

        const dateCase = new Date(caseData.date);
dateCase.setHours(0,0,0,0);

        if(dateCase > aujourdHui){

    bouton.classList.add("locked");

    bouton.innerHTML = `
<div style="
font-size:2.2rem;
font-weight:bold;
">
${caseData.numero}
</div>
`;

            bouton.addEventListener("click",()=>{

                alert(
                    "Cette surprise sera disponible le "
                    + formaterDate(caseData.date)
                );

            });

        } else {

            if(
                localStorage.getItem(
                    "case_" + caseData.numero
                ) === "ouverte"
            ){
                bouton.classList.add("opened");
            }

            bouton.addEventListener(
                "click",
                ()=>ouvrirCase(caseData)
            );
        }

    const position =
    emplacementCases[caseData.numero];

if(position){

    bouton.style.gridColumn =
        position.col;

    bouton.style.gridRow =
        position.row;
}
    
        calendrier.appendChild(bouton);

    });

}

closeModal.addEventListener("click",()=>{

    modal.classList.add("hidden");

});

window.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.classList.add("hidden");

    }

});

function afficherCompteARebours(){

    const compteur =
        document.getElementById("countdown");

    const debutCalendrier =
        new Date("2026-11-29");

    const aujourdHui =
        new Date();

    aujourdHui.setHours(0,0,0,0);

    const diff =
        Math.round(
            (debutCalendrier - aujourdHui)
            /(1000*60*60*24)
        );

    if(diff > 1){

    compteur.textContent =
    "⭐ Le calendrier commence dans "
    + diff +
    " jours";

}
else if(diff === 1){

    compteur.textContent =
    "⭐ Le calendrier commence demain !";

}
    else{

        compteur.textContent =
        "⭐ Une nouvelle surprise est disponible !";

    }

}

afficherCompteARebours();
actualiserCases();
