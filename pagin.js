const recomendacionesResiduos = {
    "celular": "📱 Contiene metales valiosos y litio. No lo tires a la basura común. Llévalo a un centro de acopio para extraer sus partes de forma segura.",
    "telefono": "📱 Contiene metales valiosos y litio. No lo tires a la basura común. Llévalo a un centro de acopio para extraer sus partes de forma segura.",
    "computadora": "💻 Las tarjetas madre tienen oro y cobre. Si aún enciende, puedes actualizar su almacenamiento o donarla a una escuela local.",
    "laptop": "💻 Las tarjetas madre tienen oro y cobre. Si aún enciende, puedes actualizar su almacenamiento o donarla a una escuela local.",
    "bateria": "🔋 ¡Altamente contaminante! Contiene químicos pesados que dañan el agua subterránea. Llévalas siempre a contenedores de reciclaje de pilas certificados.",
    "pila": "🔋 ¡Altamente contaminante! Contiene químicos pesados que dañan el agua subterránea. Llévalas siempre a contenedores de reciclaje de pilas certificados.",
    "cargador": "🔌 Los cables de cobre se pueden triturar para recuperar el metal. Enróllalos limpiamente y deposítalos en cajas de cables viejos.",
    "cable": "🔌 Los cables de cobre se pueden triturar para recuperar el metal. Enróllalos limpiamente y deposítalos en cajas de cables viejos.",
    "television": "📺 Las pantallas pueden contener mercurio o gases dañinos. Deben desmantelarse en plantas industriales especializadas.",
    "tele": "📺 Las pantallas pueden contener mercurio o gases dañinos. Deben desmantelarse en plantas industriales especializadas."
};

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

function buscarResiduo() {
    const termino = searchInput.value.toLowerCase().trim();
    if (termino === "") {
        alert("Por favor, escribe el nombre de algún aparato electrónico (ej. celular, pila).");
        return;
    }

    if (recomendacionesResiduos[termino]) {
        alert(`♻️ Guía ReciTech para [${termino.toUpperCase()}]:\n\n${recomendacionesResiduos[termino]}`);
    } else {
        alert(`🔍 No tenemos registrado "${termino}" en la base de datos. Tip general: Si usa cables o baterías, no lo tires a la basura común.`);
    }
}
if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', buscarResiduo);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            buscarResiduo();
        }
    });
}
function evaluarDispositivo(tieneSegundaVida) {
    const resultDiv = document.getElementById('quizResult');
    if (resultDiv) {
        resultDiv.style.display = "block"; 

        if (tieneSegundaVida) {
            resultDiv.style.backgroundColor = "#e8f5e9";
            resultDiv.style.color = "#2e7d32";           
            resultDiv.style.padding = "15px";
            resultDiv.style.borderRadius = "8px";
            resultDiv.style.marginTop = "15px";
            resultDiv.innerHTML = "💡 <strong>¡Excelente opción!</strong> Tu dispositivo califica para una segunda vida. Intenta repararlo, actualizar sus componentes o dónalo a una escuela local que lo necesite antes de considerar tirarlo.";
        } else {
            resultDiv.style.backgroundColor = "#fff3e0"; 
            resultDiv.style.color = "#ef6c00";          
            resultDiv.style.padding = "15px";
            resultDiv.style.borderRadius = "8px";
            resultDiv.style.marginTop = "15px";
            resultDiv.innerHTML = "♻️ <strong>Destino: Reciclaje Limpio.</strong> Al estar completamente inservible, lo ideal es que lo lleves a los contenedores físicos de <strong>ReciTech</strong> para recuperar sus metales valiosos de forma segura.";
        }
    }
}
const suggestionsForm = document.getElementById('suggestionsForm');
const formFeedback = document.getElementById('formFeedback');

if (suggestionsForm && formFeedback) {
    suggestionsForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nombre = document.getElementById('userName').value;
        formFeedback.style.display = "block";
        formFeedback.style.backgroundColor = "#e8f5e9";
        formFeedback.style.color = "#2e7d32";
        formFeedback.innerHTML = `¡Gracias por tu sugerencia, <strong>${nombre}</strong>! Tus ideas nos ayudan a mejorar ReciTech.`;
        suggestionsForm.reset();
    });
}
