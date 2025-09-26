import express from 'express';
import {
    addChargerDetails,
    getChargersList,
    getChargerById,
    updateChargerById,
    deleteChargerById
} from '../controller/controller.js'

const router = express.Router();

//Register a new charger (with station, model, capacity, connectors).
router.post('/api/v1/chargers', addChargerDetails);
//List chargers (filter by station, status, location).
router.get('/api/v1/chargers', getChargersList);
//Get details of specific charger.
router.get('/api/v1/chargers/:id', getChargerById);
//Update charger metadata (firmware, location, operator).
router.put('/api/v1/chargers/:id', updateChargerById);
//Remove charger (soft delete recommended).
router.delete('/api/v1/chargers/:id', deleteChargerById);

export default router;