import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import { successResponse, errorResponse } from '../utils/response.util';

const prisma = new PrismaClient();

export const getAllPositions = async (req: Request, res: Response) => {
  try {
    const positions = await prisma.position.findMany({
      where: { isActive: true },
      orderBy: { namaPosisi: 'asc' },
    });

    res.json(successResponse('Positions retrieved successfully', positions));
  } catch (error) {
    console.error('Get all positions error:', error);
    res.status(500).json(errorResponse('Failed to get positions', error));
  }
};

export const createPosition = async (req: AuthRequest, res: Response) => {
  try {
    const { namaPosisi, deskripsi } = req.body;

    const position = await prisma.position.create({
      data: {
        namaPosisi,
        deskripsi,
      },
    });

    res.status(201).json(successResponse('Position created successfully', { position }));
  } catch (error: any) {
    console.error('Create position error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json(errorResponse('Position already exists'));
    }
    res.status(500).json(errorResponse('Failed to create position', error));
  }
};

export const updatePosition = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { namaPosisi, deskripsi, isActive } = req.body;

    const position = await prisma.position.update({
      where: { id },
      data: {
        namaPosisi,
        deskripsi,
        isActive,
      },
    });

    res.json(successResponse('Position updated successfully', { position }));
  } catch (error) {
    console.error('Update position error:', error);
    res.status(500).json(errorResponse('Failed to update position', error));
  }
};

export const deletePosition = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.position.delete({
      where: { id },
    });

    res.json(successResponse('Position deleted successfully'));
  } catch (error) {
    console.error('Delete position error:', error);
    res.status(500).json(errorResponse('Failed to delete position', error));
  }
};