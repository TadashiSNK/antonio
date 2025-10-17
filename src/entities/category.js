import { EntitySchema } from "typeorm";

const category = new EntitySchema({
    name: "Category",
    tableName: "category",
    columns: {
        id: {primary:true, type: "int", generated: "increment"},
        name: {type: "varchar", length:50, nullable: false},
        createddAt: {type: "timestamp", nullable: false, default: () => "CURRENT_TIMESTAMP"},
        deleteddAt: {type: "timestamp", nullable: true}
    }
});

export default category;