const db = require('../config/db.reservas.js');

const reservasService = {
    
    verificarSolapamiento: async (idEspacio, fechaInicio, fechaFin) => {
        const query = `
            SELECT idreservation FROM reservation 
            WHERE cultural_place_id = ? 
            AND state = 'Aprobada'
            AND NOT (ocupation_final_date < ? OR ocupation_first_date > ?)
        `;
        const [filas] = await db.query(query, [idEspacio, fechaInicio, fechaFin]);
        return filas.length > 0; 
    },

   
    crearReserva: async (datosReserva) => {
        const [resultado] = await db.query('INSERT INTO reservation SET ?', [datosReserva]);
        return resultado;
    },
    
    consultarEstado: async (idReserva) => {
        const [filas] = await db.query('SELECT state FROM reservation WHERE idreservation = ?', [idReserva]);
        return filas[0];
    }
};

module.exports = reservasService;