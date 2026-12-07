import express from 'express';
import 'dotenv/config'; /// normalement utiliser par server.js mais je l'ai mis ici pour que le test vitest fonctionne
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
//import { PrismaClient } from '../src/generated/prisma/client.ts';
import { schemaInscription, schemaConnexion, schemaModifCompte, schemaCreateChambre, schemaGetChambre, schemaModifChambre, schemaReservation } from '../src/schemas.js';
import cors from 'cors';

import chambresRoutes from './routes/chambres.js';
import hotelsRoutes from './routes/hotels.js';
import reservationsRoutes from './routes/reservations.js';
import authRoutes from './routes/auth.js';
import voyageursRoutes from './routes/voyageur.js';

const app = express();
app.use(express.json());

app.use(cors({ origin: ['http://localhost:5173'] }));

app.use('/chambres', chambresRoutes);
app.use('/hotels', hotelsRoutes);
app.use('/reservations', reservationsRoutes);
app.use('/auth', authRoutes);
app.use('/voyageurs', voyageursRoutes);

const spec = swaggerJsdoc({
definition: {
openapi: '3.0.0',
info: { title: 'API', version: '1.0.0' },
components: { securitySchemes: { bearerAuth: { type: 'http', scheme:'bearer', bearerFormat: 'JWT' } } },
},
apis: ['./src/**/*.js'],
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));


app.get('/', (req, res) => {
    res.json({ message: 'API en ligne' });
});
export default app;