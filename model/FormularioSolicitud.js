import DataBase from "../config/Database.js";

export  default class FormularioSolicitud {
    constructor() {
    }

    //INSERTAR NUEVO FORMULARIO
    async insertarFormulario(nombre,
                             apellidos,
                             rut,
                             telefono,
                             correo,
                             fechaNacimiento,
                             disponibilidadPaciente,
                             motivoConsulta,
                             contactoEmergencia,
                             modalidadAtencion,
                             convenio,
                             otraPersona,
                             parentesco,
                             direccion,
                             comoNosEncontro
                             ) {
        try {
            const conexion = DataBase.getInstance();
            const query = `INSERT INTO formularioSolicitud (
            nombre,
            apellidos,
            rut,
            telefono,
            correo,
            fechaNacimiento,
            disponibilidadPaciente,
            motivoConsulta,
            contactoEmergencia,
            modalidadAtencion,
            convenio,
            otraPersona,
            parentesco,
            direccion,
            comoNosEncontro) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
            const params = [
                nombre,
                apellidos,
                rut,
                telefono,
                correo,
                fechaNacimiento,
                disponibilidadPaciente,
                motivoConsulta,
                contactoEmergencia,
                modalidadAtencion,
                convenio,
                otraPersona,
                parentesco,
                direccion,
                comoNosEncontro];

            return await conexion.ejecutarQuery(query, params);

        }catch (error) {
            throw error;
        }
    }

    //CAMBIAR EL ESTADO DE LA SOLICITUD
    async cambiarEstadoFormulario(estadoSolicitud,id_formulario) {
        try {
            const conexion = DataBase.getInstance();
            const query = `
            UPDATE formularioSolicitud SET 
            estadoSolicitud = ? WHERE id_formulario = ?`;
            const params = [estadoSolicitud,id_formulario];

            return await conexion.ejecutarQuery(query, params);

                    }catch (error) {
            throw error;
        }
    }

    //BORRAR FORMULARIO POR ID ESPECIFICO
    async borradoLogicoFormulario(id_formulario) {
        try {
            const conexion = DataBase.getInstance();
            const query = `UPDATE formularioSolicitud SET estadoLogicoPeticion = 0 WHERE id_formulario = ?`;
            const params = [id_formulario];
            return await conexion.ejecutarQuery(query, params);
        }catch (error) {
            throw error;
        }
    }

    //CAMBIAR EL PROFESIONAL ASIGNADO
    async cambiarProfesionalAsignado(profesionalAsignado,id_formulario) {
        try {
            const conexion = DataBase.getInstance();
            const query = `UPDATE formularioSolicitud SET profesionalAsignado = ? WHERE id_formulario = ?`;
            const params = [ profesionalAsignado,id_formulario];
            return await conexion.ejecutarQuery(query, params);
        }catch (error) {
            throw error;
        }
    }

    //SELECCIONAR TODOS LOS FORMULARIOS
    async seleccionarTodosLosFormularios() {
        try {
            const conexion = DataBase.getInstance();
            const query = `SELECT * FROM formularioSolicitud WHERE id_formulario <> 0 AND (estadoLogicoPeticion IS NULL OR estadoLogicoPeticion <> 0)`;
            return await conexion.ejecutarQuery(query);
        }catch (error) {
            throw error;
        }
    }

    //SELECCIONAR FORMULARIO POR ID ESPECIFICO
    async seleccionarFormularioEspecifico(id_formulario) {
        try {
            const conexion = DataBase.getInstance();
            const query = `SELECT * FROM formularioSolicitud WHERE id_formulario = ? AND (estadoLogicoPeticion IS NULL OR estadoLogicoPeticion <> 0)`;
            const params = [id_formulario];
            return await conexion.ejecutarQuery(query, params);
        }catch (error) {
            throw error;
        }
    }


    //SELECCIONAR FORMULARIO POR PRFOFESIONAL
    async seleccionarPorProfesional(profesionalAsignado) {
        try {
            const conexion = DataBase.getInstance();
            const query = `SELECT * FROM formularioSolicitud WHERE profesionalAsignado LIKE ? AND (estadoLogicoPeticion IS NULL OR estadoLogicoPeticion <> 0)`;
            const params = [`%${profesionalAsignado}%`];
            return await conexion.ejecutarQuery(query, params);
        }catch (error) {
            throw error;
        }
    }


    //SELECCIONAR FORMULARIO POR RANGO DE FECHAS ESPECIFICOS
    async seleccionarPorRangoDeFechas(profesionalAsignado) {
        try {
            const conexion = DataBase.getInstance();
            const query = `SELECT * FROM formularioSolicitud WHERE profesionalAsignado LIKE ? AND (estadoLogicoPeticion IS NULL OR estadoLogicoPeticion <> 0)`;
            const params = [`%${profesionalAsignado}%`];
            return await conexion.ejecutarQuery(query, params);
        }catch (error) {
            throw error;
        }
    }

    //SELECCIONAR FORMULARIO POR RANGO DE FECHAS ESPECIFICOS
    async seleccionarEntreFechas(fechaConsultaInicio, fechaConsultaFinal) {
        try {
            const conexion = DataBase.getInstance();
            const query = `
             SELECT * FROM formularioSolicitud 
             WHERE fechaConsulta
             BETWEEN  ? AND  ?
             AND (estadoLogicoPeticion IS NULL OR estadoLogicoPeticion <> 0)
             `;
            const params = [fechaConsultaInicio, fechaConsultaFinal];
            return await conexion.ejecutarQuery(query, params);
        }catch (error) {
            throw error;
        }
    }




    //SELECCIONAR FORMULARIO POR RANGO DE FECHAS ESPECIFICOS
    async seleccionarSegunEstado(estadoSolicitud) {
        try {
            const conexion = DataBase.getInstance();
            const query = `
             SELECT * FROM formularioSolicitud 
             WHERE estadoSolicitud = ? AND estadoLogicoPeticion <> 0
             `;
            const params = [estadoSolicitud];
            return await conexion.ejecutarQuery(query, params);
        }catch (error) {
            throw error;
        }
    }


}
