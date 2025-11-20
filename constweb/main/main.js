// main.js - VERSIÓN COMPLETA CORREGIDA

// ===============================
// FUNCIONES GENERALES
// ===============================

// Función para mostrar mensajes
function showMessage(elementId, message, type) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.className = `msg Bs{type}`;
        setTimeout(() => {
            element.textContent = '';
            element.className = 'msg';
        }, 5000);
    }
}

// Función para verificar si el usuario está logueado
function isLoggedIn() {
    return localStorage.getItem('user') !== null;
}

// Función para obtener el usuario actual
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user'));
}

// Función para actualizar la interfaz según el estado de autenticación
function updateAuthUI() {
    const btnLogin = document.getElementById('btnLogin');
    const btnLogout = document.getElementById('btnLogout');
    const perfilLink = document.getElementById('perfilLink');
    const profileInfo = document.getElementById('profileInfo');

    if (isLoggedIn()) {
        // Usuario logueado
        if (btnLogin) btnLogin.style.display = 'none';
        if (btnLogout) btnLogout.style.display = 'block';
        if (perfilLink) perfilLink.style.display = 'block';

        // Actualizar información del perfil
        if (profileInfo) {
            const user = getCurrentUser();
            profileInfo.innerHTML = `
                <h4>Bienvenido, Bs{user.name}</h4>
                <p>Email: Bs{user.email}</p>
                <button class="btn" onclick="logout()">Cerrar Sesión</button>
            `;
        }
    } else {
        // Usuario no logueado
        if (btnLogin) btnLogin.style.display = 'block';
        if (btnLogout) btnLogout.style.display = 'none';
        if (perfilLink) perfilLink.style.display = 'none';

        // Restablecer información del perfil
        if (profileInfo) {
            profileInfo.innerHTML = 'Inicia sesión para ver tu perfil.';
        }
    }
}

// Función para manejar el cierre de sesión
function logout() {
    localStorage.removeItem('user');
    updateAuthUI();
    // Redirigir a la página principal si estamos en el index
    if (window.location.href.includes('index.html')) {
        window.location.reload();
    } else {
        window.location.href = 'pages/index.html';
    }
}

// ===============================
// FORMULARIO DE REGISTRO
// ===============================
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPass').value;
        const password2 = document.getElementById('regPass2').value;

        // Validaciones
        if (password !== password2) {
            showMessage('regMsg', 'Las contraseñas no coinciden', 'error');
            return;
        }

        if (password.length < 6) {
            showMessage('regMsg', 'La contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }

        // Verificar si el usuario ya existe
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            showMessage('regMsg', 'El usuario ya existe', 'error');
            return;
        }

        // Registrar nuevo usuario
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        showMessage('regMsg', 'Registro exitoso. Redirigiendo...', 'success');
        setTimeout(() => {
            window.location.href = '../login.html';
        }, 2000);
    });
}

// ===============================
// FORMULARIO DE LOGIN
// ===============================
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const userInput = document.getElementById('loginUser').value;
        const password = document.getElementById('loginPass').value;

        // Verificar credenciales
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => (u.email === userInput || u.name === userInput) && u.password === password);

        if (user) {
            // Iniciar sesión
            localStorage.setItem('user', JSON.stringify(user));
            showMessage('loginMsg', 'Inicio de sesión exitoso. Redirigiendo...', 'success');
            setTimeout(() => {
                window.location.href = 'pages/index.html';
            }, 2000);
        } else {
            showMessage('loginMsg', 'Credenciales incorrectas', 'error');
        }
    });
}

// ===============================
// FORMULARIO DE CONTACTO
// ===============================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const phone = document.getElementById('contactPhone').value;
        const projectType = document.getElementById('contactProjectType').value;
        const message = document.getElementById('contactMsg').value;

        // Guardar mensaje de contacto
        const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
        const newContact = { 
            name, 
            email, 
            phone, 
            projectType, 
            message, 
            date: new Date().toLocaleString() 
        };
        contacts.push(newContact);
        localStorage.setItem('contacts', JSON.stringify(contacts));

        // Limpiar formulario
        contactForm.reset();
        showMessage('contactResp', 'Mensaje enviado correctamente. Te contactaremos pronto.', 'success');
    });
}

// ===============================
// CALCULADORA DE PRESUPUESTO
// ===============================
function initCalculator() {
    const budgetForm = document.getElementById('budgetForm');
    const areaInput = document.getElementById('area');
    const areaRange = document.getElementById('areaRange');
    const areaValue = document.getElementById('areaValue');
    const btnGuardarPresupuesto = document.getElementById('btnGuardarPresupuesto');
    const btnImprimirPresupuesto = document.getElementById('btnImprimirPresupuesto');
    
    // Sincronizar inputs de área
    if (areaInput && areaRange && areaValue) {
        areaInput.addEventListener('input', function() {
            areaRange.value = this.value;
            areaValue.textContent = this.value + ' m²';
        });
        
        areaRange.addEventListener('input', function() {
            areaInput.value = this.value;
            areaValue.textContent = this.value + ' m²';
        });
        
        // Establecer valor inicial
        areaValue.textContent = areaInput.value + ' m²';
    }
    
    // Calcular presupuesto al enviar el formulario
    if (budgetForm) {
        budgetForm.addEventListener('submit', function(e) {
            e.preventDefault();
            calcularPresupuesto();
        });
    }
    
    // Calcular presupuesto al cambiar cualquier valor
    const calculatorInputs = document.querySelectorAll('#budgetForm input, #budgetForm select');
    calculatorInputs.forEach(input => {
        input.addEventListener('change', function() {
            setTimeout(calcularPresupuesto, 100);
        });
    });
    
    // Guardar presupuesto
    if (btnGuardarPresupuesto) {
        btnGuardarPresupuesto.addEventListener('click', guardarPresupuesto);
    }
    
    // Imprimir presupuesto
    if (btnImprimirPresupuesto) {
        btnImprimirPresupuesto.addEventListener('click', imprimirPresupuesto);
    }
    
    // Cargar presupuestos guardados
    cargarPresupuestosGuardados();
    
    // Calcular presupuesto inicial
    calcularPresupuesto();
}

function calcularPresupuesto() {
    // Obtener valores del formulario
    const area = parseFloat(document.getElementById('area').value) || 0;
    const costoM2Base = parseFloat(document.getElementById('tipoConstruccion').value) || 0;
    const numPisos = parseFloat(document.getElementById('numPisos').value) || 1;
    const calidadAcabados = parseFloat(document.getElementById('calidadAcabados').value) || 1;
    const ubicacion = parseFloat(document.getElementById('ubicacion').value) || 1;
    const incluyeProyecto = document.getElementById('incluyeProyecto').checked;
    const incluyeLicencias = document.getElementById('incluyeLicencias').checked;
    
    // Calcular área total (considerando pisos)
    const areaTotal = area * numPisos;
    
    // Calcular costos
    const costoM2Ajustado = costoM2Base * calidadAcabados * ubicacion;
    const costoConstruccion = areaTotal * costoM2Ajustado;
    const costoProyecto = incluyeProyecto ? costoConstruccion * 0.08 : 0; // 8% del costo de construcción
    const costoLicitaciones = incluyeLicencias ? costoConstruccion * 0.05 : 0; // 5% del costo de construcción
    
    const presupuestoTotal = costoConstruccion + costoProyecto + costoLicitaciones;
    
    // Actualizar la interfaz
    if (document.getElementById('costoM2')) {
        document.getElementById('costoM2').textContent = 'Bs' + costoM2Ajustado.toLocaleString('es-PE');
        document.getElementById('areaTotal').textContent = areaTotal.toLocaleString('es-PE') + ' m²';
        document.getElementById('costoConstruccion').textContent = 'Bs' + costoConstruccion.toLocaleString('es-PE');
        document.getElementById('costoProyecto').textContent = 'Bs' + costoProyecto.toLocaleString('es-PE');
        document.getElementById('costoLicencias').textContent = 'Bs' + costoLicitaciones.toLocaleString('es-PE');
        document.getElementById('presupuestoTotal').textContent = 'Bs' + presupuestoTotal.toLocaleString('es-PE');
    }
    
    return {
        area,
        areaTotal,
        tipoConstruccion: document.getElementById('tipoConstruccion').options[document.getElementById('tipoConstruccion').selectedIndex].text,
        calidadAcabados: document.getElementById('calidadAcabados').options[document.getElementById('calidadAcabados').selectedIndex].text,
        ubicacion: document.getElementById('ubicacion').options[document.getElementById('ubicacion').selectedIndex].text,
        numPisos: document.getElementById('numPisos').options[document.getElementById('numPisos').selectedIndex].text,
        incluyeProyecto,
        incluyeLicencias,
        costoM2: costoM2Ajustado,
        costoConstruccion,
        costoProyecto,
        costoLicitaciones,
        presupuestoTotal,
        fecha: new Date().toLocaleDateString('es-PE')
    };
}

function guardarPresupuesto() {
    if (!isLoggedIn()) {
        alert('Debes iniciar sesión para guardar presupuestos');
        return;
    }

    const presupuesto = calcularPresupuesto();
    const nombre = prompt('Ingresa un nombre para este presupuesto:', 
                         `Presupuesto Bs{presupuesto.areaTotal}m² - Bs{new Date().toLocaleDateString()}`);
    
    if (nombre) {
        // Obtener presupuestos guardados
        const presupuestosGuardados = JSON.parse(localStorage.getItem('presupuestos')) || [];
        
        // Agregar nuevo presupuesto
        presupuestosGuardados.push({
            id: Date.now(),
            nombre,
            ...presupuesto
        });
        
        // Guardar en localStorage
        localStorage.setItem('presupuestos', JSON.stringify(presupuestosGuardados));
        
        // Actualizar lista
        cargarPresupuestosGuardados();
        
        alert('Presupuesto guardado correctamente');
    }
}

function cargarPresupuestosGuardados() {
    const listaPresupuestos = document.getElementById('listaPresupuestos');
    if (!listaPresupuestos) return;
    
    const presupuestosGuardados = JSON.parse(localStorage.getItem('presupuestos')) || [];
    listaPresupuestos.innerHTML = '';
    
    if (presupuestosGuardados.length === 0) {
        listaPresupuestos.innerHTML = '<p>No hay presupuestos guardados</p>';
        return;
    }
    
    // Ordenar por fecha (más reciente primero)
    presupuestosGuardados.sort((a, b) => b.id - a.id);
    
    presupuestosGuardados.forEach(presupuesto => {
        const presupuestoElement = document.createElement('div');
        presupuestoElement.className = 'saved-budget-item';
        presupuestoElement.innerHTML = `
            <div class="saved-budget-header">
                <span class="saved-budget-title">Bs{presupuesto.nombre}</span>
                <div class="saved-budget-actions">
                    <button class="btn btn-small btn-cargar" data-id="Bs{presupuesto.id}">Cargar</button>
                    <button class="btn btn-small btn-eliminar" data-id="Bs{presupuesto.id}">Eliminar</button>
                </div>
            </div>
            <div class="saved-budget-details">
                <div>Área: Bs{presupuesto.areaTotal}m² | Total: BsBs{presupuesto.presupuestoTotal.toLocaleString('es-PE')}</div>
                <div>Bs{presupuesto.fecha}</div>
            </div>
        `;
        listaPresupuestos.appendChild(presupuestoElement);
    });
    
    // Agregar event listeners a los botones
    document.querySelectorAll('.btn-cargar').forEach(button => {
        button.addEventListener('click', function() {
            cargarPresupuesto(this.getAttribute('data-id'));
        });
    });
    
    document.querySelectorAll('.btn-eliminar').forEach(button => {
        button.addEventListener('click', function() {
            eliminarPresupuesto(this.getAttribute('data-id'));
        });
    });
}

function cargarPresupuesto(id) {
    const presupuestosGuardados = JSON.parse(localStorage.getItem('presupuestos')) || [];
    const presupuesto = presupuestosGuardados.find(p => p.id == id);
    
    if (presupuesto) {
        // Cargar valores en el formulario
        document.getElementById('area').value = presupuesto.area;
        document.getElementById('areaRange').value = presupuesto.area;
        document.getElementById('areaValue').textContent = presupuesto.area + ' m²';
        
        // Seleccionar opciones en los selects
        seleccionarOpcionPorTexto('tipoConstruccion', presupuesto.tipoConstruccion);
        seleccionarOpcionPorTexto('numPisos', presupuesto.numPisos);
        seleccionarOpcionPorTexto('calidadAcabados', presupuesto.calidadAcabados);
        seleccionarOpcionPorTexto('ubicacion', presupuesto.ubicacion);
        
        document.getElementById('incluyeProyecto').checked = presupuesto.incluyeProyecto;
        document.getElementById('incluyeLicencias').checked = presupuesto.incluyeLicencias;
        
        // Recalcular
        calcularPresupuesto();
        
        // Scroll a la calculadora
        document.getElementById('calculadora').scrollIntoView({ behavior: 'smooth' });
    }
}

function seleccionarOpcionPorTexto(selectId, texto) {
    const select = document.getElementById(selectId);
    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].text === texto) {
            select.selectedIndex = i;
            break;
        }
    }
}

function eliminarPresupuesto(id) {
    if (confirm('¿Estás seguro de que quieres eliminar este presupuesto?')) {
        const presupuestosGuardados = JSON.parse(localStorage.getItem('presupuestos')) || [];
        const nuevosPresupuestos = presupuestosGuardados.filter(p => p.id != id);
        localStorage.setItem('presupuestos', JSON.stringify(nuevosPresupuestos));
        cargarPresupuestosGuardados();
    }
}

function imprimirPresupuesto() {
    const presupuesto = calcularPresupuesto();
    const ventanaImpresion = window.open('', '_blank');
    
    ventanaImpresion.document.write(`
        <html>
            <head>
                <title>Presupuesto - Lucho's Construcción</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    h1 { color: #8b0000; }
                    .presupuesto-item { margin-bottom: 10px; }
                    .total { font-weight: bold; font-size: 1.2em; margin-top: 20px; border-top: 2px solid #000; padding-top: 10px; }
                </style>
            </head>
            <body>
                <h1>Lucho's "construyendo tus sueños"</h1>
                <h2>Presupuesto de construcción</h2>
                <div class="presupuesto-item"><strong>Fecha:</strong> Bs{presupuesto.fecha}</div>
                <div class="presupuesto-item"><strong>Área construida:</strong> Bs{presupuesto.area} m²</div>
                <div class="presupuesto-item"><strong>Área total:</strong> Bs{presupuesto.areaTotal} m²</div>
                <div class="presupuesto-item"><strong>Tipo de construcción:</strong> Bs{presupuesto.tipoConstruccion}</div>
                <div class="presupuesto-item"><strong>Calidad de acabados:</strong> Bs{presupuesto.calidadAcabados}</div>
                <div class="presupuesto-item"><strong>Ubicación:</strong> Bs{presupuesto.ubicacion}</div>
                <div class="presupuesto-item"><strong>Número de pisos:</strong> Bs{presupuesto.numPisos}</div>
                <hr>
                <div class="presupuesto-item"><strong>Costo por m²:</strong> BsBs{presupuesto.costoM2.toLocaleString('es-PE')}</div>
                <div class="presupuesto-item"><strong>Costo construcción:</strong> BsBs{presupuesto.costoConstruccion.toLocaleString('es-PE')}</div>
                <div class="presupuesto-item"><strong>Proyecto arquitectónico:</strong> BsBs{presupuesto.costoProyecto.toLocaleString('es-PE')}</div>
                <div class="presupuesto-item"><strong>Trámites y licencias:</strong> BsBs{presupuesto.costoLicencias.toLocaleString('es-PE')}</div>
                <div class="total">PRESUPUESTO TOTAL: BsBs{presupuesto.presupuestoTotal.toLocaleString('es-PE')}</div>
            </body>
        </html>
    `);
    
    ventanaImpresion.document.close();
    ventanaImpresion.print();
}

// ===============================
// INICIALIZACIÓN GENERAL
// ===============================
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar UI de autenticación
    updateAuthUI();
    
    // Configurar botón de login
    const btnLogin = document.getElementById('btnLogin');
    if (btnLogin) {
        btnLogin.addEventListener('click', function() {
            window.location.href = '../login.html';
        });
    }
    
    // Configurar botón de logout
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
        btnLogout.addEventListener('click', function() {
            logout();
        });
    }
    
    // Configurar año del footer
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Configurar botón del hero
    const btnHero = document.querySelector('.btn-hero');
    if (btnHero) {
        btnHero.addEventListener('click', function() {
            document.getElementById('calculadora').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Inicializar calculadora
    initCalculator();
});