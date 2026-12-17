import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { ExceptionView } from "./modules/execption/ExceptionView";
import { CONSTS } from "./constants";
import { HomeView } from "./modules/home/HomeShowView";


export const router = createBrowserRouter([
    {   
        Component: MainLayout,
		ErrorBoundary: ExceptionView,
        children: [
            {
                index: true,
                path: "/",
                Component: HomeView
            },
            {
				path: 'admins',
					lazy: async () => {
					const module = await import('./modules/admin/AdminListView')
					return { Component: module.AdminListView}
				},
			},
			{
				path: 'slots',
					lazy: async () => {
					const module = await import('./modules/slot/SlotListView')
					return { Component: module.SlotListView}
				},
			},
			{
				path: 'slots/create',
					lazy: async () => {
					const module = await import('./modules/slot/SlotCreateView')
					return { Component: module.SlotCreateView}
				},
			},
			{
				path: 'slots/:id/edit',
					lazy: async () => {
					const module = await import('./modules/slot/SlotEditView')
					return { Component: module.SlotEditView}
				},
			},
			{
				path: 'bookings',
					lazy: async () => {
					const module = await import('./modules/booking/BookingListView')
					return { Component: module.BookingListView}
				},
			},
			{
				path: 'bookings/create',
					lazy: async () => {
					const module = await import('./modules/booking/BookingCreateView')
					return { Component: module.BookingCreateView}
				},
			},
			{
				path: 'bookings/:id/edit',
					lazy: async () => {
					const module = await import('./modules/booking/BookingEditView')
					return { Component: module.BookingEditView}
				},
			},
			
        ]
    },
	{
		path: CONSTS.ROUTES.LOGIN,
			lazy: async () => {
			const module = await import('./modules/auth/LoginView')
			return { Component: module.LoginView}
		},
	},
	{
		path: '*',
			lazy: async () => {
			const module = await import('./modules/not-found/NotFoundView')
			return { Component: module.NotFoundView}
		},
	},
])