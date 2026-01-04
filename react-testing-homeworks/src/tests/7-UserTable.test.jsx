import { render, screen, logRoles } from "@testing-library/react";
import UserTable from "../components/7-UserTable/UserTable";
import { expect, it, vi } from "vitest";

it("render the component with mock fetch", async () => {
  const userData = [
    {
      id: 1,
      name: "faeze",
      email: "faeze@gmail.com",
      phone: "9124444222",
    },
  ];
  global.fetch = vi.fn().mockResolvedValue({
    json: async () => userData,
  });

  const { container } = render(<UserTable />);

  expect(global.fetch).toHaveBeenCalledTimes(1);
  const tableRow = await screen.findByRole("row", { name: /faeze/i });
  expect(tableRow).toBeInTheDocument();

  const rows = await screen.findAllByTestId("user-row");
  expect(rows[0]).toHaveTextContent(/faeze/i);
});
