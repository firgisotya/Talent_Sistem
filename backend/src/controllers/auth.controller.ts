import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { successResponse, errorResponse } from "../utils/response.util";

const prisma = new PrismaClient();

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, confirmPassword } = req.body;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json(errorResponse("Email already registered"));
    }

    // Check if passwords match
    if (password !== confirmPassword) {
      return res.status(400).json(errorResponse("Passwords do not match"));
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: "user",
      },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    res.status(201).json(
      successResponse("User registered successfully", {
        user,
      })
    );
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json(errorResponse("Registration failed", error));
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json(errorResponse("Invalid credentials"));
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json(errorResponse("Invalid credentials"));
    }

    // Generate JWT
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error("JWT_SECRET is not defined in environment variables");
      return res.status(500).json(errorResponse("Server configuration error"));
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      secret
    );

    res.json(
      successResponse("User Login successfully", {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      })
    );
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json(errorResponse("Login failed", error));
  }
};

import { AuthRequest } from "../middleware/auth.middleware";

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user?.id },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        biodata: true,
      },
    });

    if (!user) {
      return res.status(404).json(errorResponse("User not found"));
    }

    res.json(successResponse("User profile retrieved successfully", user));
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json(errorResponse("Failed to get profile", error));
  }
};
