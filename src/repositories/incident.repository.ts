import { IIncident, CreateIncidentInput } from "../interfaces/incident.interface.js"

const incidents: IIncident[] = [
  { id: 1, title: "Proyector sin señal", priority: "high", resolved: false },
  { id: 2, title: "Ratón sustituido", priority: "low", resolved: true },
];

let nextId: number = 3;

export function sumarIds(){
    nextId += 1;
}

export const findAll = (): IIncident[] => incidents;

export const findById = (id: number): IIncident | undefined =>
  incidents.find((incident) => incident.id === id);

export const create = (data: CreateIncidentInput): IIncident => {
  const incident: IIncident = {
    id: nextId++,
    title: data.title,
    priority: data.priority,
    resolved: false,
  };
  incidents.push(incident);
  return incident;
};