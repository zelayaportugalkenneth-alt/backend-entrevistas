import { Schema, model } from "mongoose";


export const ROLES = [
    "ADMIN",
    "PROFESOR",
    "INFORMACIONES"
] as const;


export const ESTADOS_USUARIO = [
    "ACTIVO",
    "INACTIVO"
] as const;



const UsuarioSchema = new Schema(
{
    nombres: {
        type: String,
        required: true
    },


    ap_paterno: {
        type: String,
        required: true
    },


    ap_materno: {
        type: String,
        required: true
    },


    ci: {
        type: String,
        required: true,
        unique: true
    },


    password: {
        type: String,
        required: true,
        select: false
    },


    rol: {
        type: String,
        enum: ROLES,
        required: true
    },


    materias: {
        type: [String],
        default: [],
        // Solo se utiliza cuando el rol es PROFESOR
    },


    estado: {
        type: String,
        enum: ESTADOS_USUARIO,
        default: "ACTIVO"
    },


    fecha_registro: {
        type: Date,
        default: Date.now
    }

},
{
    timestamps: true
});


export default model("Usuario", UsuarioSchema);