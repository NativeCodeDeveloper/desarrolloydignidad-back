import {Router} from "express";
import FormularioSolicitudController from "../controller/FormularioSolicitudController.js";
const router = Router();

router.post("/insertarFormulario", FormularioSolicitudController.insertarFormulario);
router.post("/cambiarEstadoFormulario", FormularioSolicitudController.cambiarEstadoFormulario);
router.post("/borradoLogicoFormulario", FormularioSolicitudController.borradoLogicoFormulario);
router.post("/cambiarProfesionalAsignado", FormularioSolicitudController.cambiarProfesionalAsignado);
router.post("/seleccionarFormularioEspecifico", FormularioSolicitudController.seleccionarFormularioEspecifico);
router.post("/profesional", FormularioSolicitudController.seleccionarPorProfesional);
router.post("/fechas", FormularioSolicitudController.seleccionarEntreFechas);
router.post("/estado", FormularioSolicitudController.seleccionarSegunEstado);
router.get("/seleccionarTodosLosFormularios", FormularioSolicitudController.seleccionarTodosLosFormularios);


export default router;
