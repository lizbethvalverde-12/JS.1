// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    const pes=parseFloat(inT1Pes.value);
   const alcada=parseFloat(inT1Alcada.value);
   const imc=pes/(alcada*alcada)
   
   outT1.textContent=imc.toFixed (2);
   if(imc < 18.5 || imc > 25)
    {
        outT1.classList.add("alerta-activa");
    }else{
        outT1.classList.remove("alerta-activa");
        
   }

}

// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)
btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

let aforament=0;
//se pone fuera porq es un avriable global 

function entrarTasca2() {

    if (aforament<5) {
        aforament++;

    }if(aforament==5){

        outT2.textContent="Aforament complet(5/5)";
        outT2.classList.add("alerta-activa");
        
    }else{
        
        outT2.textContent="persones dins: "+ aforament + "/5";
        outT2.classList.remove("alerta-activa"); 
    }
    
}

function sortirTasca2() {
    if (aforament>0) {
        
        aforament--;
        
    }
    
    if(aforament==5){
        
        outT2.textContent="Aforament complet(5/5)";
        outT2.classList.add("alerta-activa");
        
    }else{                                                            

        outT2.textContent="persones dins: "+ aforament + "/5";
        outT2.classList.remove("alerta-activa"); 
    }


}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {

    const contrasenia = inT3Pass.value;
    const longitud=contrasenia.length;
    if (longitud < 6) {
        
        outT3.textContent="Debil";
        outT3.style.backgroundColor="#fee2e2"

    }else if (longitud<=10) {
        outT3.textContent="Mitjana"
        outT3.style.backgroundColor="#fef08a";
    }
    else
    {
        outT3.textContent="Forta";
        outT3.style.backgroundColor=" #dcfce7";
    }

}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    const preu=Number(inT4Preu.value);
    const codi=inT4Codi.value.toUpperCase();
    let total=preu;

    if  (preu >50 && codi== "PROMO10") {
        total=preu- (preu*0.20);
        outT4.style.backgroundColor="#37bd66"
        outT4.textContent="descompte del 20% preu final: " +total;
    }else if( preu>50 || codi=="PROMO10")
        {
            total=preu -(preu*0.10);
            outT4.style.backgroundColor="#37bd66"
            outT4.textContent="descompte del 10% preu final: " +total;
    }
    else
    {
        outT4.style.backgroundColor="#e5dd93 ";
        outT4.textContent="El preu és: " + preu;
    }


}


// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    const n=Number(inT5Max.value);
    let suma=0;
    for (let i= 1; i <=n; i++) {
        if (i %2==0) {
        suma=suma+i;
        
    }
    outT5.textContent="La suma es: " +suma;
    
}


}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    
    const numero=Number(inT6Num.value);
    outT6.innerHTML="";
    
    for (let i = 1; i <=10; i++) {

        const resultado=numero*i;
        let tabla=numero + "x" + i + "=" + resultado;
        if (resultado %5==0) {
            tabla= tabla+ "⭐";
        }
        outT6.innerHTML+=tabla + "<br>";
        
    }

    

}


// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
const secret=7;
let intents=3;
btnT7.addEventListener('click', executarTasca7);


function executarTasca7() {
    const num = Number(inT7Intent.value);
    intents = intents - 1;

    if (num == secret) {
        outT7.textContent = "Has encertat";
        btnT7.disabled = true;
    } else if (intents == 0) {
        outT7.textContent = "Sense intents, era el " + secret;
        btnT7.disabled = true;
    } else if (num < secret) {
        outT7.textContent = "És més alt, et queden " + intents;
    } else {
        outT7.textContent = "És més baix, et queden " + intents;
    }

}
