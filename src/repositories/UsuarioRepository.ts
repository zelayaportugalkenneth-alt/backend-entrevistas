import Usuario from "../database/models/usuario";
import bcrypt from "bcrypt";


export default class UsuarioRepository {


    async getById(id: string) {
        return await Usuario.findById(id);
    }


    async getAuthByCi(ci: string) {
        return await Usuario
            .findOne({ ci })
            .select("+password");
    }


    async comparePassword(
        plain: string,
        hash: string
    ) {
        return await bcrypt.compare(
            plain,
            hash
        );
    }


    async create(data: any) {

        const hashedPassword = await bcrypt.hash(
            data.password,
            10
        );


        return await Usuario.create({

            ...data,

            password: hashedPassword

        });
    }


    async getAll() {
        return await Usuario.find();
    }


    async update(
        id: string,
        data: any
    ) {

        return await Usuario.findByIdAndUpdate(
            id,
            data,
            {
                new:true
            }
        );
    }


    async delete(id:string) {

        return await Usuario.findByIdAndDelete(id);

    }

}