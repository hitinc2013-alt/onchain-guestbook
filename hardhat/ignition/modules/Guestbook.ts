import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("GuestbookModule", (m) => {
  const c = m.contract("Guestbook");
  return { c };
});