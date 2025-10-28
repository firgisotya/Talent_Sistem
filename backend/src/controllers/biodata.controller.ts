import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import { successResponse, errorResponse } from '../utils/response.util';

const prisma = new PrismaClient();

export const createBiodata = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const {
      posisiDilamar,
      nama,
      noKtp,
      tempatLahir,
      tanggalLahir,
      jenisKelamin,
      agama,
      golonganDarah,
      status,
      alamatKtp,
      alamatTinggal,
      email,
      noTelp,
      kontakDaruratNama,
      kontakDaruratHubungan,
      bersediaDitempatkan,
      penghasilanDiharapkan,
      pendidikan,
      pelatihan,
      pekerjaan,
      skills,
      targetUserId, // Allow admin to create biodata for another user
    } = req.body;

    // Check if the user is admin and wants to create biodata for another user
    const biodataUserId = req.user!.role === 'ADMIN' && targetUserId ? targetUserId : userId;

    // Check if biodata already exists
    const existingBiodata = await prisma.biodata.findUnique({
      where: { userId: biodataUserId },
    });

    if (existingBiodata) {
      return res.status(400).json(errorResponse('Biodata already exists for this user'));
    }

    // Create biodata with relations
    const biodata = await prisma.biodata.create({
      data: {
        userId: biodataUserId,
        posisiDilamar,
        nama,
        noKtp,
        tempatLahir,
        tanggalLahir: new Date(tanggalLahir),
        jenisKelamin,
        agama,
        golonganDarah,
        status,
        alamatKtp,
        alamatTinggal,
        email,
        noTelp,
        kontakDaruratNama,
        kontakDaruratHubungan,
        bersediaDitempatkan,
        penghasilanDiharapkan: parseInt(penghasilanDiharapkan),
        pendidikan: {
          create: pendidikan || [],
        },
        pelatihan: {
          create: pelatihan || [],
        },
        pekerjaan: {
          create: pekerjaan || [],
        },
        skills: {
          create: skills || [],
        },
      },
      include: {
        pendidikan: true,
        pelatihan: true,
        pekerjaan: true,
        skills: true,
      },
    });

    res.status(201).json(successResponse('Biodata created successfully', { biodata }));
  } catch (error: any) {
    console.error('Create biodata error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json(errorResponse('No KTP already registered'));
    }
    res.status(500).json(errorResponse('Failed to create biodata', error));
  }
};

export const getBiodata = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;

    const biodata = await prisma.biodata.findUnique({
      where: { userId },
      include: {
        pendidikan: true,
        pelatihan: true,
        pekerjaan: true,
        skills: true,
      },
    });

    if (!biodata) {
      return res.status(404).json(errorResponse('Biodata not found'));
    }

    res.json(successResponse('Biodata retrieved successfully', biodata));
  } catch (error) {
    console.error('Get biodata error:', error);
    res.status(500).json(errorResponse('Failed to get biodata', error));
  }
};

export const updateBiodata = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const {
      posisiDilamar,
      nama,
      noKtp,
      tempatLahir,
      tanggalLahir,
      jenisKelamin,
      agama,
      golonganDarah,
      status,
      alamatKtp,
      alamatTinggal,
      email,
      noTelp,
      kontakDaruratNama,
      kontakDaruratHubungan,
      bersediaDitempatkan,
      penghasilanDiharapkan,
      pendidikan,
      pelatihan,
      pekerjaan,
      skills,
    } = req.body;

    // Check if biodata exists - first check by userId (user updating their own biodata)
    let existingBiodata = await prisma.biodata.findUnique({
      where: { userId },
    });

    // If not found by userId, try to find by ID from params (admin updating specific biodata)
    if (!existingBiodata && req.params.id) {
      existingBiodata = await prisma.biodata.findUnique({
        where: { id: req.params.id },
      });
    }

    if (!existingBiodata) {
      return res.status(404).json(errorResponse('Biodata not found'));
    }

    // Verify user can update this biodata (either own or has admin privileges)
    if (existingBiodata.userId !== userId && req.user!.role !== 'ADMIN') {
      return res.status(403).json(errorResponse('Forbidden: Cannot update this biodata'));
    }

    // Delete existing relations
    await prisma.pendidikanTerakhir.deleteMany({ where: { biodataId: existingBiodata.id } });
    await prisma.riwayatPelatihan.deleteMany({ where: { biodataId: existingBiodata.id } });
    await prisma.riwayatPekerjaan.deleteMany({ where: { biodataId: existingBiodata.id } });
    await prisma.skill.deleteMany({ where: { biodataId: existingBiodata.id } });

    // Update biodata
    const biodata = await prisma.biodata.update({
      where: { id: existingBiodata.id },
      data: {
        posisiDilamar,
        nama,
        noKtp,
        tempatLahir,
        tanggalLahir: new Date(tanggalLahir),
        jenisKelamin,
        agama,
        golonganDarah,
        status,
        alamatKtp,
        alamatTinggal,
        email,
        noTelp,
        kontakDaruratNama,
        kontakDaruratHubungan,
        bersediaDitempatkan,
        penghasilanDiharapkan: parseInt(penghasilanDiharapkan),
        pendidikan: {
          create: pendidikan || [],
        },
        pelatihan: {
          create: pelatihan || [],
        },
        pekerjaan: {
          create: pekerjaan || [],
        },
        skills: {
          create: skills || [],
        },
      },
      include: {
        pendidikan: true,
        pelatihan: true,
        pekerjaan: true,
        skills: true,
      },
    });

    res.json(successResponse('Biodata updated successfully', { biodata }));
  } catch (error: any) {
    console.error('Update biodata error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json(errorResponse('No KTP already registered'));
    }
    res.status(500).json(errorResponse('Failed to update biodata', error));
  }
};

export const getBiodataById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const biodata = await prisma.biodata.findUnique({
      where: { id: id },
      include: {
        pendidikan: true,
        pelatihan: true,
        pekerjaan: true,
        skills: true,
      },
    });

    if (!biodata) {
      return res.status(404).json(errorResponse('Biodata not found'));
    }

    // Verify user can access this biodata (either own or has admin privileges)
    if (biodata.userId !== userId && req.user!.role !== 'ADMIN') {
      return res.status(403).json(errorResponse('Forbidden: Cannot access this biodata'));
    }

    res.json(successResponse('Biodata retrieved successfully', biodata));
  } catch (error) {
    console.error('Get biodata by ID error:', error);
    res.status(500).json(errorResponse('Failed to get biodata', error));
  }
};

export const deleteBiodata = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;

    // Check if biodata exists - first check by userId (user deleting their own biodata)
    let biodataToDelete = await prisma.biodata.findUnique({
      where: { userId },
    });

    // If not found by userId, try to find by ID from params (admin deleting specific biodata)
    if (!biodataToDelete && req.params.id) {
      biodataToDelete = await prisma.biodata.findUnique({
        where: { id: req.params.id },
      });
    }

    if (!biodataToDelete) {
      return res.status(404).json(errorResponse('Biodata not found'));
    }

    // Verify user can delete this biodata (either own or has admin privileges)
    if (biodataToDelete.userId !== userId && req.user!.role !== 'ADMIN') {
      return res.status(403).json(errorResponse('Forbidden: Cannot delete this biodata'));
    }

    await prisma.biodata.delete({
      where: { id: biodataToDelete.id },
    });

    res.json(successResponse('Biodata deleted successfully'));
  } catch (error) {
    console.error('Delete biodata error:', error);
    res.status(500).json(errorResponse('Failed to delete biodata', error));
  }
};