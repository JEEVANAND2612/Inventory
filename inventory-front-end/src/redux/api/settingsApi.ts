import { api } from "../store";
import {
  User,
  Organization,
  Warehouse,
  UserCreate,
  WarehouseCreate,
} from "../slices/settingsSlice";

/* =======================
   USERS
======================= */

// GET
export const fetchUsers = () =>
  api<User[]>("/users/");

// CREATE (NO id)
export const createUser = (user: UserCreate) =>
  api<User>("/users/", {
    method: "POST",
    body: JSON.stringify(user),
  });

// UPDATE (id in URL, body without id)
export const updateUserApi = (
  id: string,
  user: UserCreate
) =>
  api<User>(`/users/${id}/`, {
    method: "PUT",
    body: JSON.stringify(user),
  });

// DELETE
export const deleteUserApi = (userId: string) =>
  api<void>(`/users/${userId}/`, {
    method: "DELETE",
  });

/* =======================
   ORGANIZATION
======================= */

export const fetchOrganization = () =>
  api<Organization>("/organization/");

export const saveOrganizationApi = (org: Organization) =>
  api<Organization>("/organization/", {
    method: "POST",
    body: JSON.stringify(org),
  });

export const updateOrganizationApi = (org: Organization) =>
  api<Organization>("/organization/", {
    method: "PUT",
    body: JSON.stringify(org),
  });

/* =======================
   WAREHOUSES
======================= */

// GET
export const fetchWarehouses = () =>
  api<Warehouse[]>("/warehouses/");

// CREATE (NO id)
export const createWarehouse = (wh: WarehouseCreate) =>
  api<Warehouse>("/warehouses/", {
    method: "POST",
    body: JSON.stringify(wh),
  });

// UPDATE (id in URL)
export const updateWarehouseApi = (
  id: string,
  wh: WarehouseCreate
) =>
  api<Warehouse>(`/warehouses/${id}/`, {
    method: "PUT",
    body: JSON.stringify(wh),
  });

// DELETE
export const deleteWarehouseApi = (whId: string) =>
  api<void>(`/warehouses/${whId}/`, {
    method: "DELETE",
  });
