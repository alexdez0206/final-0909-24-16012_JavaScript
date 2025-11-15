function calcularTotal() {
    const nombre = document.getElementById('nombre').value.trim();
    const precio = parseFloat(document.getElementById('precio').value);
    const cantidad = parseInt(document.getElementById('cantidad').value);
    
    if (!nombre || isNaN(precio) || isNaN(cantidad) || precio < 0 || cantidad < 0) {
        alert('Por favor, completa todos los campos correctamente');
        return;
    }
    
    const total = precio * cantidad;
    
    document.getElementById('nombreResultado').textContent = nombre;
    document.getElementById('precioResultado').textContent = precio.toFixed(2);
    document.getElementById('cantidadResultado').textContent = cantidad;
    document.getElementById('totalResultado').textContent = total.toFixed(2);
    document.getElementById('resultado').classList.add('mostrar');
}

document.getElementById('cantidad').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calcularTotal();
});
