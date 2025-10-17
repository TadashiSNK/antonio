import { EntitySchema } from "typeorm";

const user = new EntitySchema({
    name: "User",
    tableName: "Tbl_user",
    columns: {
        id: {primary:true, type: "int", generated: "increment"},
        name: {type: "varchar", length:50, nullable: false},
        password: {type: "varchar", length:50, nullable:false},
        email: {type: "varchar", length:50, nullable:false},
        typeUser: {type:"enum", enum: ["admin", "comum"], nullable: false},
        createddAt: {type: "datetime", nullable: false, default: () => "CURRENT_TIMESTAMP"},
        deleteddAt: {type: "datetime", nullable: true}
    }
});

export default user;