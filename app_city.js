const express = require('express');
const patrimonio = require('./services/patrimonio');
const reservas = require('./services/reservas');

const app = express();
app.use(express.json()); 


// Registrar un espacio cultural

app.post('/api/espacios', async (req, res) => {
    try {
        const datos = req.body;
        await patrimonio.registrarEspacio(datos);
        res.status(201).json({ mensaje: "Espacio cultural registrado con éxito." });
    } catch (error) {
        res.status(500).json({ error: "Error al registrar el espacio", detalle: error.message });
    }
});

//  Registrar solicitud de reserva

app.post('/api/reservas', async (req, res) => {
    try {
        const { cultural_place_id, organization_id, aforo_solicitado, ocupation_first_date, ocupation_final_date, reservation_date } = req.body;

        const espacio = await patrimonio.obtenerEspacioPorId(cultural_place_id);
        if (!espacio) {
            return res.status(404).json({ error: "El espacio no existe en DB Patrimonio." });
        }
        if (espacio.conservation.toLowerCase() !== 'operativo') {
            return res.status(400).json({ error: "El espacio no está operativo en este momento." });
        }

        if (aforo_solicitado > espacio.capacity) {
            return res.status(400).json({ error: `El aforo supera la capacidad máxima (${espacio.capacity}).` });
        }

       
        const haySolapamiento = await reservas.verificarSolapamiento(cultural_place_id, ocupation_first_date, ocupation_final_date);
        if (haySolapamiento) {
            return res.status(400).json({ error: "Ya existe una reserva aprobada para esas fechas." });
        }

        const nuevaReserva = {
            cultural_place_id,
            organization_id,
            reservation_date,
            state: 'Pendiente', 
            ocupation_first_date,
            ocupation_final_date
        };

        await reservas.crearReserva(nuevaReserva);
        res.status(201).json({ mensaje: "Solicitud de reserva registrada correctamente." });

    } catch (error) {
        res.status(500).json({ error: "Error procesando la reserva", detalle: error.message });
    }
});

//  Consultar estado de reserva

app.get('/api/reservas/:id', async (req, res) => {
    try {
        const idReserva = req.params.id;
        const estado = await reservas.consultarEstado(idReserva);

        if (!estado) {
            return res.status(404).json({ error: "Reserva no encontrada." });
        }

        res.status(200).json({ id_reserva: idReserva, estado: estado.state });
    } catch (error) {
        res.status(500).json({ error: "Error al consultar la reserva", detalle: error.message });
    }
});

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});