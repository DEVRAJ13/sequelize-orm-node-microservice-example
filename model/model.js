import { DataTypes } from 'sequelize';
import { sequelize } from '../db/db.js';

const Charger = sequelize.define('Charger', {
    stationId: { type: DataTypes.INTEGER, allowNull: false },
    model: { type: DataTypes.STRING, allowNull: false },
    capacityKw: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    connectors: { type: DataTypes.JSON },
    status: {
        type: DataTypes.ENUM('available', 'in_use', 'faulted', 'maintenance'),
        defaultValue: 'available'
    },
    location: { type: DataTypes.STRING },
    firmwareVersion: { type: DataTypes.STRING },
    operator: { type: DataTypes.STRING },
    deletedAt: { type: DataTypes.DATE, allowNull: true }
}, {
    tableName: "chargers",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    paranoid: true, // enables soft delete using deletedAt
});

// Sync database
await sequelize.sync({ alter: true });

export { Charger };


