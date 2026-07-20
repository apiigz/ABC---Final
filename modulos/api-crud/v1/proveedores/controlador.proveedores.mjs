import * as modelo from './modelo.proveedores.mjs'

const MENSAJES_PRODUCTOS = {
    '23505' : 'El codigo de producto ya existe',
    '22001' : 'El la longitud del campo exece los permitido'
}
const MENSAJES_TIPOS = {
    INFO : 'info',
    ERROR : 'error'
}

export async function obtenerProveedores(req, res) {
    try {
        const resultado = await modelo.obtenerProveedores();
        if (resultado.rows.length > 0){
            res.json(resultado.rows);
        } else {
            res.status(404).json({ mensaje: 'No se encontraron proveedores'});
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: MENSAJES_PRODUCTOS[error.code] || 'Error en el servidor', tipo: MENSAJES_TIPOS.ERROR });
    }
}

export async function obtenerProveedor(req, res) {
    try {
        const { id } = req.params;
        const resultado = await modelo.obtenerProveedor(id);
        if (resultado.rows.length > 0) {
            res.json(resultado.rows);
        } else {
            res.status(404).json({ mensaje: 'Proveedor no encontrado', tipo: MENSAJES_TIPOS.INFO });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: MENSAJES_PRODUCTOS[error.code] || 'Error en el servidor', tipo: MENSAJES_TIPOS.ERROR });
    }
}

export async function crearProveedor(req, res) {
    try {
        const { nombre, telefono, email } = req.body;
        if (!nombre || !telefono || !email) {
            return res.status(400).json({ mensaje: 'Datos incompletos', tipo: MENSAJES_TIPOS.INFO });
        }
        const resultado = await modelo.crearProveedor({
            nombre: nombre.trim(),
            telefono: telefono.trim(),
            email: email.trim()
        });
        const {id: idCreado } = resultado.rows[0];
        res.status(201).json({ mensaje: `Proveedor ${idCreado} creado correctamente`, tipo: MENSAJES_TIPOS.INFO });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: MENSAJES_PRODUCTOS[error.code] || 'Error en el servidor', tipo: MENSAJES_TIPOS.ERROR });
    }
}

export async function modificarProveedor(req, res) {
    try {
        const { id } = req.params;
        const { nombre, telefono, email } = req.body;
        if (!id || !nombre || !telefono || !email) {
            return res.status(400).json({ mensaje: 'Datos incompletos', tipo: MENSAJES_TIPOS.INFO });
        }
        const resultado = await modelo.modificarProveedor({ 
            id, 
            nombre: nombre.trim(), 
            telefono: telefono.trim(), 
            email: email.trim()
        });

        console.log(resultado.rows[0]);
        const {id: idModificado} = resultado.rows[0];
        res.json({ mensaje: `Proveedor ${idModificado} modificado correctamente`, tipo: MENSAJES_TIPOS.INFO });

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: MENSAJES_PRODUCTOS[error.code] || 'Error en el servidor', tipo: MENSAJES_TIPOS.ERROR });
    }
}

export async function eliminarProveedor(req, res) {
    try {
        const { id } = req.params;
        const resultado = await modelo.eliminarProveedor(id);
        if (resultado.rowCount > 0) {
            const {id: idEliminado } = resultado.rows[0];
            res.json({ mensaje: `Proveedor ${idEliminado} eliminado correctamente`, tipo: MENSAJES_TIPOS.INFO });
        }
        else {
            res.status(404).json({ mensaje: 'Proveedor no encontrado', tipo: MENSAJES_TIPOS.INFO });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: MENSAJES_PRODUCTOS[error.code] || 'Error en el servidor', tipo: MENSAJES_TIPOS.ERROR });
    }
}
