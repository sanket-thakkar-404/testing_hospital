import { Doctors } from "@/data/doctors";

export function getDoctorsByDepartment(departmentId: string) {
  return Doctors.filter(doc => doc.departmentId === departmentId);
}

export function getDoctorById(id: string) {
  const doctor = Doctors.find(doc => doc.id === id);

  if (!doctor) {
    console.warn(`Doctor not found with id: ${id}`);
    return null;
  }

  return doctor;
}

