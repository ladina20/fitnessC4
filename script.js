// 1.HAMBURGER
function toggleMenu(){
    const nav = document.getElementById("navMenu");
    nav.classList.toggle("active");
}

//DARK LIGHT MODE
function toggleTheme() {
    const body =document.body;
    const themeBtn = document.getElementById("themeBtn");
    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")){
        themeBtn.innerHTML = "&#127769;";
    }
    else{
        themeBtn.innerHTML = "&#9728;&#65039;";
    }
}

// SEARCH BAR
function searchContent(){
    let input = document.getElementById("searchInput").value.toLowerCase();
    let items = document.querySelectorAll(".searchable");

    items.forEach(item => {
        let text =item.innerText.toLowerCase();
        if (text.includes(input)){
            item.style.display = "";
        }
        else{
            item.style.display = "none";
        }
    })
}

// bouton tradiksyon
function toggleLangMenu(){
    document.getElementById("langList").classList.toggle("show");
    
}

function changeLang(lang){
    document.getElementById("langList").classList.remove("show");
    const langBtn = document.getElementById("langBtn");

    //teks tradiksyon

    if(lang === "kr"){
        langBtn.innerHTML = "KR &#127760;";

        //pou header
        document.getElementById("nav-prog").innerText = "pwogram";
        document.getElementById("nav-coach").innerText = "Antrenè";
        document.getElementById("nav-reg").innerText = "Enskripsyon";

        //hero
        document.getElementById("hero-title").innerText = "transfòme kò ou, ranfòse lespri ou";
        document.getElementById("hero-sub").innerText = "Pi bon klèb jimnastik pou atenn objektif ou.";
        document.getElementById("searchInput").placeholder ="Chache yon pwogram oswa yon antrenè...";

        //seksyon pwogram
        document.getElementById("title-prog").innerText = "pwogram nou yo";
        document.getElementById("p1-title").innerText = "Kadyo ak andirans";
        document.getElementById("p1-desc").innerText = "amelyore souf ou epi brile grès avec machin nou yo.";
        document.getElementById("p2-title").innerText = "Miskilasyon";
        document.getElementById("p2-desc").innerText = "Devlope misk ou yo gras pwa lib ak gid yo.";
        document.getElementById("p3-title").innerText = "Yoga ak Fleksibilite";
        document.getElementById("p3-desc").innerText = "Jwenn ekilib ant kòw ak lespriw gras ak kou yoga gide";

        //seksyon antrene
        document.getElementById("title-coach").innerText = "Antrenè nou yo";
        document.getElementById("c1-role").innerText = "Espesyalis nan miskilasyon ak fòs";
        document.getElementById("c2-role").innerText = "Ekspè nan kadyo";
        document.getElementById("c3-role").innerText = "Mèt reyabilite fizik";
        
        //fòmilè
        document.getElementById("title-reg").innerText = "Enskri kounye a";
        document.getElementById("fullName").placeholder = "Non konplè ou";
        document.getElementById("email").placeholder = "imèl ou";
        document.getElementById("opt1").innerText = "Kadyo ak andirans";
        document.getElementById("opt2").innerText = "Miskilasyon";
        document.getElementById("opt3").innerText = "Yoga ak fleksibilite";
        document.getElementById("btn-submit").innerText = "Voye enskripsyon an ale";

        //footer

        document.getElementById("footerDesc").innerText = "Espas modèn pou transfome kò ou, ranfòse lespri ou";
        document.getElementById("footerLinks").innerText = "Lyen rapid";
        document.getElementById("footerContact").innerText = "kontak & lè ouvèti";
        document.getElementById("footerHours").innerText = "Lendi - Samdi : 6:AM - 7:00 PM";
        document.getElementById("footerCopy").innerText = "© 2026 APEX Fitness Club. Tout dwa rezève.";

    }

     else if(lang === "fr"){
        langBtn.innerHTML = "FR &#127760;"
        document.getElementById("nav-prog").innerText = "programmes";
        document.getElementById("nav-coach").innerText = "Entraineurs";
        document.getElementById("nav-reg").innerText = "inscriptions";
        
        // hero
        document.getElementById("hero-title").innerText = "transformez votre corps, renforcez vptre esprit.";
        document.getElementById("hero-sub").innerText = "le meilleur club de fitness pour atteindre vos objectifs.";
        document.getElementById("searchInput").placeholder = "cherchez un programme ou un coach...";

        //seksyon pwogra
        document.getElementById("title-prog").innerText ="Nos programmes";
        document.getElementById("p1-title").innerText ="Cardio et Endurence";
        document.getElementById("p1-desc").innerText ="ameliorez souffle et brulez des calories avec nos machines de pointe.";
        document.getElementById("p2-title").innerText ="Musculation";
        document.getElementById("p2-desc").innerText ="Développez  votre force musculaire grace à des poids libres et guidés .";
        document.getElementById("p3-title").innerText ="Yoga et Flexibilité";
        document.getElementById("p3-desc").innerText ="Trouvez l'equilibre entre le corps et l'esprit avec des cours de yoga guidés";

        //seksyon antrene

document.getElementById("title-coach").innerText = "Nos entraineurs";
        document.getElementById("c1-role").innerText = "Especialiste en musculation et force.";
        document.getElementById("c2-role").innerText = "expert en cardio, zumba et perte de poids.";
        document.getElementById("c3-role").innerText = "Maitre de yoga et rehabilité physique.";
        
        //fòmilè
        document.getElementById("title-reg").innerText = "S'inscrire maintenant";
        document.getElementById("fullName").placeholder = "Votre nom complet";
        document.getElementById("email").placeholder = "Votre email";
        document.getElementById("opt1").innerText = "Cardio et endurance";
        document.getElementById("opt2").innerText = "Musculation";
        document.getElementById("opt3").innerText = "Yoga ak flexibilité";
        document.getElementById("btn-submit").innerText = "Envoyer l'inscription";

        //footer
        document.getElementById("footerDesc").innerText = "Un espace moderne pour transformer votre corps, renforcez votre esprit";
        document.getElementById("footerLinks").innerText = "Liens rapides";
        document.getElementById("footerContact").innerText = "contact & horaires";
        document.getElementById("footerHours").innerText = "Lundi - Samedi : 6:AM - 7:00 PM";
        document.getElementById("footerCopy").innerText = "© 2026 APEX Fitness Club. Tous droits reservés";

    }

    else if(lang === "en"){
        langBtn.innerHTML = "En &#127760;"

        //pou header
        document.getElementById("nav-prog").innerText = "programs";
        document.getElementById("nav-coach").innerText = "Trainers";
        document.getElementById("nav-reg").innerText = "Register";

        //hero
        document.getElementById("hero-title").innerText = "transform your body, strengthen your mind";
        document.getElementById("hero-sub").innerText =  "The best fitness club to reach your physical goals.";
        document.getElementById("searchInput").placeholder ="Search for a program or a trainer...";

        //seksyon pwogram
        document.getElementById("title-prog").innerText ="Our programs.";
        document.getElementById("p1-title").innerText ="Cardio and endurance";
        document.getElementById("p1-desc").innerText ="Improve your breathing and burn calories with state-of-te-art machine.";
        document.getElementById("p2-title").innerText ="Weight training";
        document.getElementById("p2-desc").innerText ="Develop your muscular strength using free and guided weights.";
        document.getElementById("p3-title").innerText ="Yoga and Flexibility";
        document.getElementById("p3-desc").innerText ="Find balance between body and mind with guided yoga classes.";

        //seksyon antrene
        document.getElementById("title-coach").innerText = "Our trainers";
        document.getElementById("c1-role").innerText = "specialist in weight training and strenght";
        document.getElementById("c2-role").innerText = "Expert in cardio";
        document.getElementById("c3-role").innerText = "Master of yoga and physical rehabilitatio";
        
        //fòmilè
        document.getElementById("title-reg").innerText = "Register now";
        document.getElementById("fullName").placeholder = "Your full name";
        document.getElementById("email").placeholder = "Your email";
        document.getElementById("opt1").innerText = "cardio and endurance";
        document.getElementById("opt2").innerText = "weight training";
        document.getElementById("opt3").innerText = "yoga & flexibility";
        document.getElementById("btn-submit").innerText = "submit registration";

        //footer

        document.getElementById("footerDesc").innerText = "A modern space to transform your body, strengthen your mind";
        document.getElementById("footerLinks").innerText = "Quick links";
        document.getElementById("footerContact").innerText = "contact & hours";
        document.getElementById("footerHours").innerText = "Monday - Saturday : 6:AM - 7:00 PM";
        document.getElementById("footerCopy").innerText = "© 2026 APEX Fitness Club. All rights reserved";

    }        
}

        //5 validasyon 
        function submitForm(event){
            event.preventDefault();
            let name = document.getElementById("fullName").value;
            let prog = document.getElementById("programSelect").value;
            let msg =document.getElementById("formMessage");

            //mesaj confimasyon
            msg.innerText = "Mèsi" + name + "!Enskripsyon w nan pwogram " + prog + "lan anrejistre avèk siksè. Nap kontaktew pou konfime enskripsyon an";
            
            //vide l apre fin voyel
            document.getElementById("regForm").requestFullscreen();
        }

