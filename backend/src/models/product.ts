import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { database } from "../db/database.js";

const NON_NEGATIVE_STOCK = "products_stock_non_negative";

async function ensureNonNegativeStock(): Promise<void> {
  await database.query(`ALTER TABLE products DROP CONSTRAINT IF EXISTS ${NON_NEGATIVE_STOCK}`);
  await database.query(`ALTER TABLE products ADD CONSTRAINT ${NON_NEGATIVE_STOCK} CHECK (stock >= 0)`);
}

export class Product extends Model<InferAttributes<Product>, InferCreationAttributes<Product>> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare price: string;
  declare stock: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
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
    hooks: {
      afterSync: async () => {
        await ensureNonNegativeStock();
      },
    },
  },
);
