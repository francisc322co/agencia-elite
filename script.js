document.addEventListener("DOMContentLoaded", function() {
    // Seleccionamos los elementos del DOM
    const botones = document.querySelectorAll(".agregar");
    const listaCarrito = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total");
    const btnLimpiar = document.getElementById("limpiar");
    const btnComprar = document.getElementById("comprar-ahora");

    let carrito = JSON.parse(localStorage.getItem("carritoElite")) || [];

    // --- FUNCIÓN: ACTUALIZAR EL CARRITO ---
    function actualizarVista() {
        if (!listaCarrito) return;
        listaCarrito.innerHTML = "";
        let sumaTotal = 0;

        carrito.forEach((item, index) => {
            const li = document.createElement("li");
            li.style.cssText = "display:flex; justify-content:space-between; padding:12px 0; border-bottom:1px solid #222; font-size:0.9rem;";
            li.innerHTML = `
                <span>${item.nombre}</span>
                <span class="gold-text">$${item.precio.toLocaleString()}</span>
            `;
            listaCarrito.appendChild(li);
            sumaTotal += item.precio;
        });

        totalElemento.textContent = sumaTotal.toLocaleString();
    }

    // --- EVENTO: AGREGAR (EL BOTÓN QUE ME MOSTRASTE) ---
    botones.forEach(boton => {
        boton.onclick = function() {
            const nombre = this.getAttribute("data-nombre");
            const precio = parseInt(this.getAttribute("data-precio"));

            carrito.push({ nombre, precio });
            localStorage.setItem("carritoElite", JSON.stringify(carrito));
            
            // Efecto de "Botón Pulsado"
            this.style.transform = "scale(0.95)";
            this.innerText = "¡AÑADIDO!";
            setTimeout(() => {
                this.style.transform = "scale(1)";
                this.innerText = "AGREGAR AL CARRITO";
            }, 600);

            actualizarVista();
        };
    });

    // --- EVENTO: LIMPIAR ---
    if (btnLimpiar) {
        btnLimpiar.onclick = () => {
            carrito = [];
            localStorage.removeItem("carritoElite");
            actualizarVista();
        };
    }

    // --- EVENTO: FACTURA DIDÁCTICA ---
    if (btnComprar) {
        btnComprar.onclick = () => {
            if (carrito.length === 0) return alert("Tu selección está vacía.");

            let subtotal = 0;
            let detalleFactura = "";
            
            carrito.forEach(item => {
                detalleFactura += `| ${item.nombre.padEnd(20)} | $${item.precio.toLocaleString().padStart(10)} |\n`;
                subtotal += item.precio;
            });

            // EL RECIBO TIPO TICKET
            const facturaTexto = `
      ===============================
             RECIBO DE SERVICIOS
                 ÉLITE 360°
      ===============================
      Fecha: ${new Date().toLocaleDateString()}
      ID Venta: #ELT-${Math.floor(Math.random() * 9000) + 1000}
      -------------------------------
      DETALLE DEL PEDIDO:
      -------------------------------
      ${detalleFactura}
      -------------------------------
      TOTAL A PAGAR: $${subtotal.toLocaleString()}
      ===============================
      ¡LA ESTRATEGIA INICIA AHORA!
      Un consultor te contactará.
      ===============================
            `;

            alert(facturaTexto);
        };
    }

    actualizarVista();
});


document.addEventListener("DOMContentLoaded", function() {
    const opciones = document.querySelectorAll(".opcion-card");
    const inputObjetivo = document.getElementById("objetivo-seleccionado");

    opciones.forEach(opcion => {
        opcion.addEventListener("click", function() {
            // Quitamos la clase activa de todas
            opciones.forEach(o => o.classList.remove("active"));
            // La añadimos a la que hicimos clic
            this.classList.add("active");
            // Guardamos el valor
            inputObjetivo.value = this.dataset.valor;
        });
    });

    // Manejo del envío
    const formConfig = document.getElementById("formConfigurador");
    if(formConfig) {
        formConfig.addEventListener("submit", function(e) {
            e.preventDefault();
            if(!inputObjetivo.value) {
                alert("Por favor, selecciona un objetivo para tu proyecto.");
                return;
            }
            
            const nombre = document.getElementById("nombre").value;
            alert(`¡Excelente elección, ${nombre}! \n\nHemos recibido tu interés en: ${inputObjetivo.value}. \nAnalizaremos tu visión y te contactaremos en breve.`);
            this.reset();
            opciones.forEach(o => o.classList.remove("active"));
        });
    }
});
// --- Lógica del Configurador de Proyectos ---
const tarjetasOpcion = document.querySelectorAll(".opcion-card");
const inputSecreto = document.getElementById("objetivo-seleccionado");

tarjetasOpcion.forEach(tarjeta => {
    tarjeta.addEventListener("click", function() {
        // Quitamos el dorado de todas
        tarjetasOpcion.forEach(t => t.classList.remove("active"));
        // Ponemos dorado a la elegida
        this.classList.add("active");
        // Guardamos el valor para el envío
        inputSecreto.value = this.dataset.valor;
    });
});
// --- Validación Visual de Correo ---
const emailInput = document.getElementById("email");

if (emailInput) {
    emailInput.addEventListener("input", function() {
        const emailValue = this.value;
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regla de correo válido
        
        if (pattern.test(emailValue)) {
            this.style.borderColor = "var(--gold)";
            this.style.boxShadow = "0 0 10px rgba(201, 162, 39, 0.4)";
            // Añadimos un pequeño check visual si quieres (opcional)
            this.style.backgroundImage = "url('https://cdn-icons-png.flaticon.com')";
            this.style.backgroundSize = "20px";
            this.style.backgroundRepeat = "no-repeat";
            this.style.backgroundPosition = "95% center";
        } else {
            this.style.backgroundImage = "none";
            this.style.borderColor = "#333";
        }
    });
}

// --- Efecto de Brillo Magnético en Títulos ---
document.querySelectorAll('.gold-text').forEach(text => {
    text.addEventListener('mousemove', (e) => {
        const { x, y } = text.getBoundingClientRect();
        const mouseX = e.clientX - x;
        const mouseY = e.clientY - y;
        text.style.textShadow = `0 0 15px rgba(201, 162, 39, 0.8)`;
    });
    text.addEventListener('mouseleave', () => {
        text.style.textShadow = 'none';
    });
});

// --- Generador de Polvo de Oro ---
function crearParticulas() {
    const container = document.querySelector('.particles-container');
    if(!container) return;

    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'gold-particle';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.top = Math.random() * 100 + 'vh';
        p.style.animationDuration = (Math.random() * 10 + 5) + 's';
        p.style.opacity = Math.random() * 0.5;
        container.appendChild(p);
    }
}
crearParticulas();

// --- Generador Universal de Polvo de Oro ÉLITE ---
function iniciarParticulas() {
    const container = document.querySelector('.particles-container');
    if(!container) return;

    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'gold-particle';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.top = Math.random() * 100 + 'vh';
        p.style.animationDuration = (Math.random() * 12 + 8) + 's';
        p.style.opacity = Math.random() * 0.4;
        container.appendChild(p);
    }
}
// Ejecutar al cargar la página
window.onload = iniciarParticulas;

