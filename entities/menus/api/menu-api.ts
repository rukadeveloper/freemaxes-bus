import { MenuData } from "@/app/api/menu/route";
import { apiClient } from "@/shared/api/apiClient";

export async function menuApi() {
    return await apiClient<MenuData[]>("/api/menu");
}