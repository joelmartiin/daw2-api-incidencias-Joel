// src/services/incident.service.ts
import * as repository from "../repositories/incident.repository.js";
import { IIncident, CreateIncidentInput } from "../interfaces/incident.interface.js";

export const getAll = (): IIncident[] => repository.findAll();

export const getById = (id: number): IIncident => {
  const incident = repository.findById(id);
  if (!incident) {
    const error = new Error("Incidencia no encontrada") as Error & { status?: number };
    error.status = 404;
    throw error;
  }
  return incident;
};

export const create = (data: CreateIncidentInput): IIncident =>
  repository.create(data);