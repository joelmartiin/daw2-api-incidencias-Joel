// src/controllers/incident.controller.ts
import { Request, Response } from "express";
import * as service from "../services/incident.service.js";

export const getAll = (_req: Request, res: Response): void => {
  res.status(200).json(service.getAll());
};

export const getById = (req: Request, res: Response): void => {
  const id: number = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "El id debe ser un entero positivo" });
    return;
  }
  res.status(200).json(service.getById(id));
};

export const create = (req: Request, res: Response): void => {
  const { title, priority }: { title?: unknown; priority?: unknown } =
    req.body ?? {};

  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({ error: "title es obligatorio y no puede estar vacío" });
    return;
  }
  if (priority !== "low" && priority !== "high") {
    res.status(400).json({ error: "priority debe ser 'low' o 'high'" });
    return;
  }

  res.status(201).json(service.create({ title: title.trim(), priority }));
};