import { DataTypes, Model } from "sequelize";
import { database } from "../db/database.js";

// Permite declarar os atributos da entidade para o TypeScript sem criar propriedades reais na instância em tempo de execução
export class Product extends Model {
  declare id: string;
  declare name: string;
  declare price: string;
  declare stock: number;
  declare createdAt: Date;
  declare updatedAt: Date;
}

Product.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize: database,
    tableName: "products",
    timestamps: true,
  },
);
