import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Doctors } from "@/constants";
import {
  getPatientAppointments,
} from "@/lib/actions/appointment.actions";
import { getPatient } from "@/lib/actions/patient.actions";
import { formatDateTime } from "@/lib/utils";
import { Appointment, Patient } from "@/types/appwrite.types";

const PatientAppointments = async ({
  params: { userId },
}: SearchParamProps) => {
  const patientDoc = await getPatient(userId);
  const patient = patientDoc as Patient | undefined;
  const rawAppointments = await getPatientAppointments(userId);
  const appointments = (rawAppointments ?? []) as Appointment[];

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-[860px] flex-1 flex-col py-10">
          <div className="mb-12 flex items-center justify-between">
            <Image
              src="/assets/icons/logo-full.svg"
              height={1000}
              width={1000}
              alt="logo"
              className="h-10 w-fit"
            />
            <Link href={`/patients/${userId}/new-appointment`}>
              <Button className="shad-primary-btn">New Appointment</Button>
            </Link>
          </div>

          <section className="mb-8 space-y-4">
            <h1 className="header">Appointment History</h1>
            <p className="text-dark-700">
              {patient?.name
                ? `Viewing appointments for ${patient.name}`
                : "Your appointment history"}
            </p>
          </section>

          {appointments.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((appt) => {
                const doctor = Doctors.find(
                  (doc) => doc.name === appt.primaryPhysician
                );
                return (
                  <div
                    key={appt.$id}
                    className="flex flex-col gap-4 rounded-lg bg-dark-400 p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      {doctor && (
                        <Image
                          src={doctor.image}
                          alt={doctor.name}
                          width={40}
                          height={40}
                          className="size-10 rounded-full border border-dark-500"
                        />
                      )}
                      <div>
                        <p className="text-14-medium">
                          Dr. {appt.primaryPhysician}
                        </p>
                        <p className="text-12-regular text-dark-700">
                          {formatDateTime(appt.schedule).dateTime}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <StatusBadge status={appt.status} />
                      {appt.reason && (
                        <p className="max-w-[200px] truncate text-12-regular text-dark-600">
                          {appt.reason}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4 py-12">
              <p className="text-dark-700">No appointments found.</p>
              <Link href={`/patients/${userId}/new-appointment`}>
                <Button className="shad-primary-btn">Book an Appointment</Button>
              </Link>
            </div>
          )}

          <p className="copyright py-12">&copy; 2025 CarePulse</p>
        </div>
      </section>

      <Image
        src="/assets/images/appointments-bg.png"
        height={1000}
        width={1000}
        alt="appointments"
        className="side-img max-w-[390px]"
      />
    </div>
  );
};

export default PatientAppointments;
