import { Metadata } from "next";
import TicketsClient from "./TicketsClient";

export const metadata: Metadata = {
  title: "Quản lý Tickets | Admin",
  description: "Hệ thống quản lý yêu cầu liên hệ",
};

export default function TicketsPage() {
  return <TicketsClient />;
}
