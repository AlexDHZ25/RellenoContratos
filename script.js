function cargarPaquetes() {
    const tipo = document.getElementById('tipo_evento').value;
    const select = document.getElementById('select_paquete');
    
    select.innerHTML = '<option value="">Seleccione un paquete</option>';
    
    if (tipo) {
        select.disabled = false;
        baseDeDatosPaquetes[tipo].forEach(p => {
            let opt = document.createElement('option');
            opt.value = p.id;
            opt.innerHTML = p.nombre;
            select.appendChild(opt);
        });
    } else {
        select.disabled = true;
    }
}

function seleccionarPaquete() {
    const tipo = document.getElementById('tipo_evento').value;
    const paqueteId = document.getElementById('select_paquete').value;
    
    const paquete = baseDeDatosPaquetes[tipo].find(p => p.id === paqueteId);
    
    if (paquete) {
        document.getElementById('monto_total').value = paquete.precio;
        document.getElementById('inclusiones').value = paquete.inclusiones;
    }
}

function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Datos del formulario
    const cliente = document.getElementById('nombre_cliente').value;
    const fecha = document.getElementById('fecha_evento').value;
    const monto = document.getElementById('monto_total').value;
    const servicio = document.getElementById('inclusiones').value;

    // Diseño del PDF (Simplificado)
    doc.setFontSize(22);
    doc.text("CONTRATO DE SERVICIOS FOTOGRÁFICOS", 20, 30);
    
    doc.setFontSize(12);
    doc.text(`Cliente: ${cliente}`, 20, 50);
    doc.text(`Fecha del Evento: ${fecha}`, 20, 60);
    doc.text(`Monto Total: $${monto} MXN`, 20, 70);
    
    doc.text("Servicios contratados:", 20, 90);
    doc.setFontSize(10);
    const splitServicio = doc.splitTextToSize(servicio, 160);
    doc.text(splitServicio, 20, 100);

    doc.text("________________________", 20, 200);
    doc.text("Firma del Cliente", 20, 210);

    doc.save(`Contrato_${cliente.replace(" ", "_")}.pdf`);
}
