const db = require('../config/db.patrimonio.js');

const patrimonioService = {
    
    registrarEspacio: async (datosEspacio) => {
        const [resultado] = await db.query('INSERT INTO cultural_place SET ?', [datosEspacio]);
        return resultado;
    },

    
    obtenerEspacioPorId: async (id) => {
        const [filas] = await db.query('SELECT capacity, conservation FROM cultural_place WHERE id = ?', [id]);
        return filas[0]; 
    }
};

module.exports = patrimonioService;