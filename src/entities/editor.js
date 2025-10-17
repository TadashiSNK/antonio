import { EntitySchema } from "typeorm";

const editor = new EntitySchema({
    name: "Editor",
    tableName: "Editor",
    columns: {
        id: {primary:true, type: "int", generated: "increment"},
        name: {type: "varchar", length:50, nullable: false},
       cnpj: {type: "varchar", length:20, nullable:false},
       email: {type:"varchar", length:100, nullable: false},
        createddAt: {type: "timestamp", nullable: false, default: () => "CURRENT_TIMESTAMP"},
        deleteddAt: {type: "timestamp", nullable: true}
    }
});

export default editor;