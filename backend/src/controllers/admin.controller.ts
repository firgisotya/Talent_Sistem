import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import { successResponse, errorResponse } from '../utils/response.util';

const prisma = new PrismaClient();

export const getAllBiodata = async (req: AuthRequest, res: Response) => {
  try {
    const {
      page = 1,
      limit = 10,
      posisi,
      nama,
      tingkatPendidikan,
    } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const where: any = {};

    if (posisi) {
      where.posisiDilamar = { contains: posisi as string, mode: 'insensitive' };
    }

    if (nama) {
      where.nama = { contains: nama as string, mode: 'insensitive' };
    }

    if (tingkatPendidikan) {
      where.pendidikan = {
        some: {
          jenjangPendidikan: tingkatPendidikan as string,
        },
      };
    }

    const [biodata, total] = await Promise.all([
      prisma.biodata.findMany({
        where,
        skip,
        take: Number(limit),
        include: {
          user: {
            select: {
              email: true,
            },
          },
          pendidikan: true,
          pelatihan: true,
          pekerjaan: true,
          skills: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.biodata.count({ where }),
    ]);

    const responseData = {
      data: biodata,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    };

    res.json(successResponse('Biodata retrieved successfully', responseData));
  } catch (error) {
    console.error('Get all biodata error:', error);
    res.status(500).json(errorResponse('Failed to get biodata', error));
  }
};

export const getBiodataById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const biodata = await prisma.biodata.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            email: true,
          },
        },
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
    console.error('Get biodata by id error:', error);
    res.status(500).json(errorResponse('Failed to get biodata', error));
  }
};

export const deleteBiodataById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.biodata.delete({
      where: { id },
    });

    res.json(successResponse('Biodata deleted successfully'));
  } catch (error) {
    console.error('Delete biodata error:', error);
    res.status(500).json(errorResponse('Failed to delete biodata', error));
  }
};

export const getStatistics = async (req: AuthRequest, res: Response) => {
  try {
    const [
      totalBiodata,
      byPosition,
      byEducation,
      byGender,
    ] = await Promise.all([
      prisma.biodata.count(),
      prisma.biodata.groupBy({
        by: ['posisiDilamar'],
        _count: true,
      }),
      prisma.pendidikanTerakhir.groupBy({
        by: ['jenjangPendidikan'],
        _count: true,
      }),
      prisma.biodata.groupBy({
        by: ['jenisKelamin'],
        _count: true,
      }),
    ]);

    const statisticsData = {
      totalBiodata,
      byPosition,
      byEducation,
      byGender,
    };

    res.json(successResponse('Statistics retrieved successfully', statisticsData));
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json(errorResponse('Failed to get statistics', error));
  }
};