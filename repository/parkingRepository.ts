import { ParkingFloor } from "../models/parkingFloor";
import { ParkingTicket } from "../models/parkingTicket";

export class ParkingRepository {
  floors: ParkingFloor[] = [];
  activeTickets: Map<string, ParkingTicket> = new Map();
}
