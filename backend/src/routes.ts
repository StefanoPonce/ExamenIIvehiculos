import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSql({ url: 'file:./prisma/dev.db' });
const prisma = new PrismaClient({ adapter });

const router = Router();

router.get('/vehicles', async (req, res) => {
  const vehicles = await prisma.vehicle.findMany();
  res.json(vehicles);
});

router.post('/vehicles', async (req, res) => {
  const { model, brand, year, pricePerDay } = req.body;
  const vehicle = await prisma.vehicle.create({
    data: { model, brand, year: Number(year), pricePerDay: Number(pricePerDay) }
  });
  res.json(vehicle);
});

router.get('/customers', async (req, res) => {
  const customers = await prisma.customer.findMany();
  res.json(customers);
});

router.post('/customers', async (req, res) => {
  const { name, phone, email, license } = req.body;
  const customer = await prisma.customer.create({
    data: { name, phone, email, license }
  });
  res.json(customer);
});

router.post('/rentals', async (req, res) => {
  const { vehicleId, customerId, startDate, endDate } = req.body;

  const vehicle = await prisma.vehicle.findUnique({ where: { id: Number(vehicleId) } });
  if (!vehicle || vehicle.status === 'Alquilado') {
    return res.status(400).json({ error: 'Vehículo no disponible' });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const totalPaid = days * vehicle.pricePerDay;

  const rental = await prisma.rental.create({
    data: {
      vehicleId: Number(vehicleId),
      customerId: Number(customerId),
      startDate: start,
      endDate: end,
      totalPaid
    }
  });

  await prisma.vehicle.update({
    where: { id: Number(vehicleId) },
    data: { status: 'Alquilado' }
  });

  res.json({ rental, totalPaid });
});

export default router;