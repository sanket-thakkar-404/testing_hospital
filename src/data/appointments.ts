import { Appointment } from "@/types";

const STORAGE_KEY = "hospital_appointments";

export function getAppointments(): Appointment[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveAppointment(
  appt: Omit<Appointment, "id" | "createdAt">
): Appointment {
  const appointments = getAppointments();

  const newAppt: Appointment = {
    ...appt,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  appointments.push(newAppt);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));

  return newAppt;
}