import { EntitySchema } from "typeorm";

const author = new EntitySchema({
    name: "Author",
    tableName: "tbl_author",
    columns: {
        id: {primary:true, type: "int", generated: "increment"},
        name: {type: "varchar", length:50, nullable: false},
        birthdate: {type: "timestamp", nullable:false},
       nationality: {type:"varchar", length:50, nullable: true},
        createddAt: {type: "timestamp", nullable: false, default: () => "CURRENT_TIMESTAMP"},
        deleteddAt: {type: "timestamp", nullable: true}
    }
});

export default author;