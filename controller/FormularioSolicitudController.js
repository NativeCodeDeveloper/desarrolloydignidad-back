import FormularioSolicitud from '../model/FormularioSolicitud.js';

export default class FormularioSolicitudController {
    constructor(){
    }


    //INSERTAR NUEVO FORMULARIO
    static async insertarFormulario(req,res){
        try {
            const {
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
                comoNosEncontro
                } = req.body;

            console.log(`INFORMACION RECIBIDA DEL FRONT END`);
            console.log(req.body);

            if( !nombre || !apellidos || !rut || !telefono || !correo  || !fechaNacimiento || !disponibilidadPaciente || !motivoConsulta || !contactoEmergencia || !modalidadAtencion || !convenio  || !direccion || !comoNosEncontro){
                console.log("No se enviaron los datos requeridos");
                return res.status(400).json({message: "sindata"});

            }

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.insertarFormulario(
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
                comoNosEncontro
                );

            if (respuestaModel.affectedRows === 0){
                return res.status(200).json({message : false});
            }else {
                return res.status(200).json({message : true});
            }
        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }


    //CAMBIAR EL ESTADO DE LA SOLICITUD
    static async cambiarEstadoFormulario(req,res){
        try {
            const {
                estadoSolicitud,id_formulario} = req.body;
                console.log(req.body);

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.cambiarEstadoFormulario(estadoSolicitud,id_formulario);

            if (respuestaModel.affectedRows > 0){
                return res.status(200).json({message : true});
            }else {
                return res.status(200).json({message : false});
            }
        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }



//BORRAR FORMULARIO POR ID ESPECIFICO
    static async borradoLogicoFormulario(req,res){
        try {
            const {
                id_formulario} = req.body;
            console.log(req.body);

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.borradoLogicoFormulario(id_formulario);

            if (respuestaModel.affectedRows > 0){
                return res.status(200).json({message : true});
            }else {
                return res.status(200).json({message : false});
            }
        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }

//CAMBIAR EL PROFESIONAL ASIGNADO
   static async cambiarProfesionalAsignado(req,res){
        try{
            const {id_formulario, profesionalAsignado} = req.body;
            console.log(req.body);

            if(!id_formulario || !profesionalAsignado){
                return res.status(400).json({message : "sindata"});
            }

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.cambiarProfesionalAsignado(profesionalAsignado,id_formulario);

            if (respuestaModel.affectedRows > 0){
                return res.status(200).json({message : true});
            }else {
                return res.status(200).json({message : false});
            }
        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }




//SELECCIONAR TODOS LOS FORMULARIOS
    static async seleccionarTodosLosFormularios(req,res){
        try{
            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.seleccionarTodosLosFormularios();

            if (respuestaModel){
                return res.status(200).send(respuestaModel);
            }else {
                return res.status(200).send([]);
            }
        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }




//SELECCIONAR FORMULARIO POR ID ESPECIFICO
    static async seleccionarFormularioEspecifico(req,res){
        try{
            const {id_formulario} = req.body;
            console.log(req.body);

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.seleccionarFormularioEspecifico(id_formulario);

            if (respuestaModel.length > 0){
                return res.status(200).send(respuestaModel);
            }else {
                return res.status(200).send(respuestaModel);
            }

        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }




    //SELECCIONAR FORMULARIO POR PROFESIONAL
    static async seleccionarPorProfesional(req,res){
        try{
            const {profesionalAsignado} = req.body;
            console.log(req.body);

            if(!profesionalAsignado || profesionalAsignado === ""){
                return res.status(200).json({message : "sindata"});
            }

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.seleccionarPorProfesional(profesionalAsignado);
            return res.status(200).send(respuestaModel);

        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }





    //SELECCIONAR FORMULARIO POR RANGO DE FECHAS
    static async seleccionarEntreFechas(req,res){
        try{
            const {fechaConsultaInicio, fechaConsultaFinal} = req.body;
            console.log(req.body);

            if(!fechaConsultaInicio || !fechaConsultaFinal){
                console.log("Faltan fechas")
                return res.status(200).json({message : "sindata"});
            }

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.seleccionarEntreFechas(fechaConsultaInicio, fechaConsultaFinal);
            return res.status(200).send(respuestaModel);


        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }




    //SELECCIONAR FORMULARIO POR RANGO DE FECHAS
    static async seleccionarSegunEstado(req,res){
        try{
            const {estadoSolicitud} = req.body;
            console.log(req.body);

            if(!estadoSolicitud){
                console.log("Faltan estado")
                return res.status(200).json({message : "sindata"});
            }

            const formularioSolicitudModel = new FormularioSolicitud();
            const respuestaModel = await formularioSolicitudModel.seleccionarSegunEstado(estadoSolicitud);
            return res.status(200).send(respuestaModel);


        }catch(err){
            res.status(500).send({
                message: `serverError: ${err.message}`,
            })
        }
    }

}
