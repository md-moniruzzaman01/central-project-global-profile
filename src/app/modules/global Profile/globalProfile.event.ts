import { consumeEvent } from "@libs/rabbitmq";
import { GlobalProfile } from "./globalProfile.model";

export async function HandleAdminProfileEvent(event:any) {
    try {
      const profile = new GlobalProfile({
        userId: event.userId,
        email: event.email,
        name: event.name,
        phone: event.phone,
        role: event.role,
        gender: event.gender,
        dateOfBirth: event.dateOfBirth,
        bloodGroup: event.bloodGroup,
        employeeDetails: event.employeeDetails,
        customerDetails: event.customerDetails,
        adminDetails: event.adminDetails,
      });

      await profile.save();
      console.log('Full Global profile created for user', event.userId);
    } catch (err) {
      console.error('Failed to create global profile', err);
    }
}