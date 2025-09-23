const { DataTypes } = require('sequelize');
const sequelize = require('../Conexion/database');

const Product = sequelize.define('Producto', {
    partNumber: {
        type: DataTypes.STRING,
        primaryKey: true,
        allowNull: false
    },
    productType: {
        type: DataTypes.STRING,
        allowNull: false
    },
    categorycode: {
        type: DataTypes.STRING,
        allowNull: false
    },
    brandcode: {
        type: DataTypes.STRING,
        allowNull: false
    },
    familycode: {
        type: DataTypes.STRING,
        allowNull: true
    },
    linecode: {
        type: DataTypes.STRING,
        allowNull: true
    },
    productSegmentcode: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false
    },
    value: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    valueCurrency: {
        type: DataTypes.STRING,
        allowNull: false
    },
    defaultQuantityUnits: {
        type: DataTypes.STRING,
        allowNull: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    plannerCode: {
        type: DataTypes.STRING,
        allowNull: true
    },
    sourceLink: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'product_v6',
    timestamps: false
});

module.exports = Product;