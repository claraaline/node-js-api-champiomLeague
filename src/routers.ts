import { Router } from 'express';
import { getPlayer } from './controllers/players-controllers';

console.log('Router carregado');
const router = Router(); 
router.get('/players', getPlayer);

export default router;