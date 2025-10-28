import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllPositions,
  createPosition,
  updatePosition,
  deletePosition,
} from '../controllers/position.controller';
import { authenticateToken, authorizeRole } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';

const router = Router();

/**
 * @swagger
 * /api/positions:
 *   get:
 *     summary: Get all active positions
 *     tags: [Positions]
 *     responses:
 *       200:
 *         description: List of positions
 */
router.get('/', getAllPositions);

/**
 * @swagger
 * /api/positions:
 *   post:
 *     summary: Create new position (Admin only)
 *     tags: [Positions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               namaPosisi:
 *                 type: string
 *               deskripsi:
 *                 type: string
 *     responses:
 *       201:
 *         description: Position created successfully
 */
router.post(
  '/',
  authenticateToken,
  authorizeRole('admin'),
  [body('namaPosisi').notEmpty().withMessage('Nama posisi is required')],
  validate,
  createPosition
);

/**
 * @swagger
 * /api/positions/{id}:
 *   put:
 *     summary: Update position (Admin only)
 *     tags: [Positions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               namaPosisi:
 *                 type: string
 *               deskripsi:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Position updated successfully
 */
router.put('/:id', authenticateToken, authorizeRole('admin'), updatePosition);

/**
 * @swagger
 * /api/positions/{id}:
 *   delete:
 *     summary: Delete position (Admin only)
 *     tags: [Positions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Position deleted successfully
 */
router.delete('/:id', authenticateToken, authorizeRole('admin'), deletePosition);

export default router;