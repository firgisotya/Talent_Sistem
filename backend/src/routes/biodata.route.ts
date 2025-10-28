import { Router } from 'express';
import { body } from 'express-validator';
import {
  createBiodata,
  getBiodata,
  getBiodataById,
  updateBiodata,
  deleteBiodata,
} from '../controllers/biodata.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';

const router = Router();

const biodataValidation = [
  body('posisiDilamar').notEmpty().withMessage('Posisi dilamar is required'),
  body('nama').notEmpty().withMessage('Nama is required'),
  body('noKtp').notEmpty().withMessage('No KTP is required'),
  body('tempatLahir').notEmpty().withMessage('Tempat lahir is required'),
  body('tanggalLahir').isISO8601().withMessage('Invalid tanggal lahir'),
  body('jenisKelamin').isIn(['LAKI-LAKI', 'PEREMPUAN']).withMessage('Invalid jenis kelamin'),
  body('agama').notEmpty().withMessage('Agama is required'),
  body('status').notEmpty().withMessage('Status is required'),
  body('alamatKtp').notEmpty().withMessage('Alamat KTP is required'),
  body('alamatTinggal').notEmpty().withMessage('Alamat tinggal is required'),
  body('email').isEmail().withMessage('Invalid email'),
  body('noTelp').notEmpty().withMessage('No telp is required'),
  body('kontakDaruratNama').notEmpty().withMessage('Kontak darurat nama is required'),
  body('kontakDaruratHubungan').notEmpty().withMessage('Kontak darurat hubungan is required'),
  body('bersediaDitempatkan').isBoolean().withMessage('Bersedia ditempatkan must be boolean'),
  body('penghasilanDiharapkan').isNumeric().withMessage('Penghasilan diharapkan must be numeric'),
];

/**
 * @swagger
 * /api/biodata:
 *   post:
 *     summary: Create biodata
 *     tags: [Biodata]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Biodata created successfully
 */
router.post('/', authenticateToken, biodataValidation, validate, createBiodata);

/**
 * @swagger
 * /api/biodata:
 *   get:
 *     summary: Get own biodata
 *     tags: [Biodata]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Biodata retrieved successfully
 */
router.get('/', authenticateToken, getBiodata);

/**
 * @swagger
 * /api/biodata/{id}:
 *   get:
 *     summary: Get biodata by ID
 *     tags: [Biodata]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Biodata ID
 *     responses:
 *       200:
 *         description: Biodata retrieved successfully
 *       404:
 *         description: Biodata not found
 */
router.get('/:id', authenticateToken, getBiodataById);

/**
 * @swagger
 * /api/biodata:
 *   put:
 *     summary: Update own biodata
 *     tags: [Biodata]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Biodata updated successfully
 */
router.put('/', authenticateToken, biodataValidation, validate, updateBiodata);

/**
 * @swagger
 * /api/biodata/{id}:
 *   put:
 *     summary: Update biodata by ID (Admin only)
 *     tags: [Biodata]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Biodata ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Biodata updated successfully
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Biodata not found
 */
router.put('/:id', authenticateToken, biodataValidation, validate, updateBiodata);

/**
 * @swagger
 * /api/biodata:
 *   delete:
 *     summary: Delete own biodata
 *     tags: [Biodata]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Biodata deleted successfully
 */
router.delete('/', authenticateToken, deleteBiodata);

/**
 * @swagger
 * /api/biodata/{id}:
 *   delete:
 *     summary: Delete biodata by ID (Admin only)
 *     tags: [Biodata]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Biodata ID
 *     responses:
 *       200:
 *         description: Biodata deleted successfully
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Biodata not found
 */
router.delete('/:id', authenticateToken, deleteBiodata);

export default router;