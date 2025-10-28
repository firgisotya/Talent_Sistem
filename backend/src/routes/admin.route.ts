import { Router } from 'express';
import {
  getAllBiodata,
  getBiodataById,
  deleteBiodataById,
  getStatistics,
} from '../controllers/admin.controller';
import { authenticateToken, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

// All admin routes require authentication and admin role
router.use(authenticateToken, authorizeRole('admin'));

/**
 * @swagger
 * /api/admin/biodata:
 *   get:
 *     summary: Get all biodata with filtering and pagination (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: posisi
 *         schema:
 *           type: string
 *       - in: query
 *         name: nama
 *         schema:
 *           type: string
 *       - in: query
 *         name: tingkatPendidikan
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of biodata
 */
router.get('/biodata', getAllBiodata);

/**
 * @swagger
 * /api/admin/biodata/{id}:
 *   get:
 *     summary: Get biodata by ID (Admin only)
 *     tags: [Admin]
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
 *         description: Biodata details
 */
router.get('/biodata/:id', getBiodataById);

/**
 * @swagger
 * /api/admin/biodata/{id}:
 *   delete:
 *     summary: Delete biodata by ID (Admin only)
 *     tags: [Admin]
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
 *         description: Biodata deleted successfully
 */
router.delete('/biodata/:id', deleteBiodataById);

/**
 * @swagger
 * /api/admin/statistics:
 *   get:
 *     summary: Get statistics (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistics data
 */
router.get('/statistics', getStatistics);

export default router;