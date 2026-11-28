const calendrier = document.getElementById("calendar");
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

        if(dateCase > aujourdHui){

    bouton.classList.add("locked");

    bouton.innerHTML = `
<div style="
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
height:100%;
">

<div style="
font-size:0.9rem;
margin-bottom:4px;
">
🔒
</div>

<div style="
font-size:2.2rem;
font-weight:bold;
">
${caseData.numero}
</div>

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
    "🎁 Le calendrier commence dans "
    + diff +
    " jours";

}
else if(diff === 1){

    compteur.textContent =
    "🎁 Le calendrier commence demain !";

}
    else{

        compteur.textContent =
        "🎄 Une nouvelle surprise est disponible !";

    }

}

afficherCompteARebours();
actualiserCases();
