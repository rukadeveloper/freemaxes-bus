"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { menuApi } from "../api/menu-api"
import { MenuData } from "@/app/api/menu/route";


export function useMenu() {
    const [menu, setMenu] = useState<MenuData[]>([]);

    const { data, isLoading, isError } = useQuery<MenuData[]>({
        queryKey: ["menu"],
        queryFn: async () => {
            return await menuApi();
        }
    });

    useEffect(() => {
        const setCallback = () => {
            if (data) {
                setMenu(data);
            }
        }
        setCallback();
    }, [data]);

    return { menu, isLoading, isError };

}